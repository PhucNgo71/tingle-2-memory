import { run, type Answer } from "./room";

/**
 * Who wants news from us, and which paper puzzles they would like. One hash, "tingle:wishes": the email of a grown-up, and the pictures they chose, if any.
 * The same email again replaces the list, and the answer never tells whether an email was already there.
 * To delete someone, remove the field with that email.
 */
// The same ten pictures as PICK in public/puzzle/index.html.
export const PICTURES = ["dumpling", "pho", "sushi", "kimbap", "panda", "turtle", "whale", "cat", "elephant", "penguin"];
const LANGS = ["en", "vi", "ko", "ja"], A_MINUTE = 60, ROOM_FOR = 50_000;
// A trial copy of the site keeps its lists apart, for one day.
const trial = Boolean(process.env.VERCEL_ENV) && process.env.VERCEL_ENV !== "production";
const KEY = trial ? "tingle:wishes:trial" : "tingle:wishes";

type Wish = { list: string[]; lang: string; day: string };

const emailOf = (x: unknown) => {
  const text = typeof x === "string" ? x.trim().toLowerCase() : "";
  return text.length <= 120 && /^[^\s@<>"'(),;:\\]+@[^\s@<>"'(),;:\\]+\.[^\s@<>"'(),;:\\.]{2,}$/.test(text) ? text : null;
};
const listOf = (x: unknown) => (Array.isArray(x) && x.length <= PICTURES.length && new Set(x).size === x.length && x.every((w) => PICTURES.includes(w)) ? (x as string[]) : null);

export async function addWish(input: Record<string, unknown>): Promise<Answer> {
  const email = emailOf(input.email), list = listOf(input.list);
  if (!email || !list || input.adult !== true) return { status: 400 };
  // A ceiling for the whole site, as for the rooms. It needs no address of anyone.
  const minute = `tingle:wishing:${Math.floor(Date.now() / 60000)}`, made = await run<number>("INCR", minute);
  if (made === null) return { status: 503 };
  if (made === 1) await run("EXPIRE", minute, "120");
  if (made > A_MINUTE || ((await run<number>("HLEN", KEY)) ?? 0) >= ROOM_FOR) return { status: 429 };
  const wish: Wish = { list, lang: LANGS.includes(input.lang as string) ? (input.lang as string) : "en", day: new Date().toISOString().slice(0, 10) };
  if ((await run("HSET", KEY, email, JSON.stringify(wish))) === null) return { status: 503 };
  if (trial) await run("EXPIRE", KEY, "86400");
  return { status: 204 };
}

/** How many people signed up, and how many of them would like each picture. No email leaves this file. */
export async function wishes() {
  const rows = await run<string[]>("HVALS", KEY);
  if (!rows) return null;
  const sum = Object.fromEntries(PICTURES.map((w) => [w, 0]));
  for (const row of rows) try { for (const w of (JSON.parse(row) as Wish).list) if (w in sum) sum[w]++; } catch { /* a row that somebody changed by hand */ }
  return { people: rows.length, pictures: Object.entries(sum).sort((a, b) => b[1] - a[1]) };
}
