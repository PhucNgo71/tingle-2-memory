import { createHash, randomBytes, randomInt } from "node:crypto";
import cities from "../content/class-cities.json";
import { redis } from "./count";

/**
 * A room where a class plays the same words at the same time.
 * One hash for each room, gone at the latest three hours after it was opened:
 *   m     the words, the level, the two games and the hash of the teacher's key
 *   r     the round: its number, whether it is waiting, running or over, and when it starts
 *   p:id  a player: nickname and the colors of the wooden friend
 *   d:id  how far that player is: round, right words, milliseconds since the start
 * A player's id is the hash of a key that only that player's device knows. No address and no account is stored.
 */
export const MAX_PLAYERS = 40, MIN_WORDS = 3, MAX_WORDS = 8;
const LIFE = 3 * 60 * 60, COUNTDOWN = 4500, ROOMS_A_MINUTE = 60;
const WORDS = new Set(cities.flatMap((c) => c.words.map((w) => w.word)));
// Every one of these games asks for each word exactly once, so everybody has the same number of steps.
const SPELL = ["jigsaw", "bubbles", "fish"], PICK = ["find", "shadow", "peek", "train"];

type Meta = { w: string[]; lv: number; g: [string, string]; t: string };
type Round = { n: number; s: "wait" | "go" | "end"; at: number };
export type Player = { id: string; n: string; c: string[]; d: number; ms: number };
export type RoomState = { code: string; words: string[]; lv: number; games: string[]; round: number; state: Round["s"]; startsIn: number; total: number; t: number; players: Player[] };
export type Answer = { status: number; body?: unknown };

// Only for trying the rooms on a computer without a store. It never runs on the live site.
const memory = !process.env.VERCEL && process.env.TINGLE_ROOMS === "memory" ? ((globalThis as { tingleRooms?: Map<string, Map<string, string>> }).tingleRooms ??= new Map()) : null;

/** null: the store is not connected or does not answer. */
export async function run<T>(...cmd: string[]): Promise<T | null> {
  if (!memory) return redis<T>(cmd);
  const [op, key, ...rest] = cmd, room = memory.get(key);
  const answer = () => {
    switch (op) {
      case "HGETALL": return room ? [...room].flat() : [];
      case "HMGET": return rest.map((f) => room?.get(f) ?? null);
      case "HSETNX": { if (room?.has(rest[0])) return 0; memory.set(key, (room ?? new Map()).set(rest[0], rest[1])); return 1; }
      case "HSET": { if (!room) { memory.set(key, new Map()); } const r = memory.get(key)!; for (let i = 0; i < rest.length; i += 2) r.set(rest[i], rest[i + 1]); return 1; }
      case "HINCRBY": { const r = room ?? new Map(), n = Number(r.get(rest[0]) ?? 0) + Number(rest[1]); memory.set(key, r.set(rest[0], String(n))); return n; }
      case "HDEL": rest.forEach((f) => room?.delete(f)); return 1;
      case "HLEN": return room?.size ?? 0;
      case "HVALS": return room ? [...room.values()] : [];
      case "DEL": return memory.delete(key) ? 1 : 0;
      default: return 1;
    }
  };
  return answer() as T;
}

const keyOf = (code: string) => `tingle:room:${code}`;
const hash = (key: string) => createHash("sha256").update(key).digest("hex").slice(0, 16);
const isKey = (x: unknown): x is string => typeof x === "string" && /^[A-Za-z0-9_-]{16,64}$/.test(x);
const read = <T,>(x: string | null | undefined): T | null => { try { return x ? (JSON.parse(x) as T) : null; } catch { return null; } };
export const isCode = (x: string) => /^\d{6}$/.test(x);
const bad = (status: number): Answer => ({ status });

const wordsOf = (x: unknown) => (Array.isArray(x) && x.length >= MIN_WORDS && x.length <= MAX_WORDS && new Set(x).size === x.length && x.every((w) => typeof w === "string" && WORDS.has(w)) ? (x as string[]) : null);
const levelOf = (x: unknown) => (x === 1 || x === 2 || x === 3 ? x : null);
const games = (): [string, string] => [SPELL[randomInt(SPELL.length)], PICK[randomInt(PICK.length)]];
/** A nickname of up to 14 characters, without anything that is not a letter, a number or simple punctuation. */
const nameOf = (x: unknown) => (typeof x === "string" ? [...x.normalize("NFC").replace(/[^\p{L}\p{M}\p{N} .'\-]/gu, "").replace(/\s+/g, " ").trim()].slice(0, 14).join("").trim() : "");
const colorsOf = (x: unknown) => (Array.isArray(x) && x.length <= 4 && x.every((c) => c === "" || (typeof c === "string" && /^#[0-9a-f]{6}$/i.test(c))) ? (x as string[]) : ["", "", ""]);

export async function openRoom(input: { words?: unknown; lv?: unknown }): Promise<Answer> {
  const w = wordsOf(input.words), lv = levelOf(input.lv);
  if (!w || !lv) return bad(400);
  // A ceiling for the whole site, so that nobody can fill the store. It needs no address of anyone.
  const minute = `tingle:rooms:${Math.floor(Date.now() / 60000)}`, made = await run<number>("INCR", minute);
  if (made === null) return bad(503);
  if (made === 1) await run("EXPIRE", minute, "120");
  if (made > ROOMS_A_MINUTE) return bad(429);
  const key = randomBytes(24).toString("base64url"), meta: Meta = { w, lv, g: games(), t: hash(key) };
  for (let i = 0; i < 6; i++) {
    const code = String(randomInt(100000, 1000000)), free = await run<number>("HSETNX", keyOf(code), "m", JSON.stringify(meta));
    if (free === null) return bad(503);
    if (!free) continue;
    await run("HSET", keyOf(code), "r", JSON.stringify({ n: 1, s: "wait", at: 0 } satisfies Round));
    await run("EXPIRE", keyOf(code), String(LIFE));
    return { status: 200, body: { code, key } };
  }
  return bad(503);
}

export async function lookAt(code: string): Promise<RoomState | null | undefined> {
  // The time the store was asked. A device ignores an answer that is older than the one it already has.
  const asked = Date.now(), flat = await run<string[] | Record<string, string>>("HGETALL", keyOf(code));
  if (flat === null) return undefined;
  const all = Array.isArray(flat) ? Object.fromEntries(Array.from({ length: flat.length / 2 }, (_, i) => [flat[2 * i], flat[2 * i + 1]])) : flat;
  const m = read<Meta>(all.m), r = read<Round>(all.r);
  if (!m || !r) return null;
  const players = Object.keys(all).filter((f) => f.startsWith("p:")).map((f): Player => {
    const id = f.slice(2), p = read<{ n: string; c: string[]; j: number }>(all[f]), d = read<[number, number, number]>(all[`d:${id}`]);
    return { id, n: p?.n ?? "", c: p?.c ?? ["", "", ""], d: d?.[0] === r.n ? d[1] : 0, ms: d?.[0] === r.n ? d[2] : 0 };
  });
  return { code, words: m.w, lv: m.lv, games: m.g, round: r.n, state: r.s, startsIn: r.s === "go" ? Math.max(0, r.at - Date.now()) : 0, total: m.w.length * 2, t: asked, players };
}

type Move = { a?: unknown; key?: unknown; name?: unknown; c?: unknown; round?: unknown; done?: unknown; id?: unknown; words?: unknown; lv?: unknown };
export async function move(code: string, input: Move): Promise<Answer> {
  if (!isKey(input.key)) return bad(400);
  const me = hash(input.key), room = keyOf(code), row = await run<(string | null)[]>("HMGET", room, "m", "r", `p:${me}`, `d:${me}`);
  if (!row) return bad(503);
  const m = read<Meta>(row[0]), r = read<Round>(row[1]), was = read<[number, number, number]>(row[3]);
  if (!m || !r) return bad(404);
  const state = async (): Promise<Answer> => { const s = await lookAt(code); return s ? { status: 200, body: { ...s, me } } : bad(s === null ? 404 : 503); };
  const put = (...fields: string[]) => run<number>("HSET", room, ...fields);

  // What a player does.
  if (input.a === "join") {
    const n = nameOf(input.name);
    if (!n) return bad(400);
    if (!row[2]) { const now = await lookAt(code); if (!now) return bad(503); if (now.players.length >= MAX_PLAYERS) return bad(409); }
    if ((await put(`p:${me}`, JSON.stringify({ n, c: colorsOf(input.c) }))) === null) return bad(503);
    return state();
  }
  if (input.a === "right") {
    if (!row[2]) return bad(410); // The teacher removed this player.
    const done = Number(input.done), total = m.w.length * 2;
    if (r.s !== "go" || input.round !== r.n || !Number.isInteger(done) || done < 1 || done > total) return state();
    if (was?.[0] !== r.n || done > was[1]) if ((await put(`d:${me}`, JSON.stringify([r.n, done, Math.max(0, Date.now() - r.at)]))) === null) return bad(503);
    return state();
  }

  // What only the teacher may do.
  if (me !== m.t) return bad(403);
  switch (input.a) {
    case "go": if (r.s === "wait") await put("r", JSON.stringify({ n: r.n, s: "go", at: Date.now() + COUNTDOWN } satisfies Round)); break;
    case "end": if (r.s === "go") await put("r", JSON.stringify({ ...r, s: "end" })); break;
    case "again": {
      const w = input.words === undefined ? m.w : wordsOf(input.words), lv = input.lv === undefined ? m.lv : levelOf(input.lv);
      if (!w || !lv) return bad(400);
      await put("m", JSON.stringify({ ...m, w, lv, g: games() }), "r", JSON.stringify({ n: r.n + 1, s: "wait", at: 0 } satisfies Round));
      break;
    }
    case "drop": if (typeof input.id === "string" && /^[0-9a-f]{16}$/.test(input.id)) await run("HDEL", room, `p:${input.id}`, `d:${input.id}`); break;
    case "close": await run("DEL", room); return { status: 200, body: { closed: true } };
    default: return bad(400);
  }
  return state();
}
