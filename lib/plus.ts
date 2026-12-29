import { createHash, createHmac, randomInt, timingSafeEqual } from "node:crypto";
import plus from "../content/plus.json";
import { run, type Answer } from "./room";

/**
 * Tingle Plus: the Hard level and the added word cards, paid once, opened with a code.
 *
 * The switch is "stage" in content/plus.json:
 *   off    nothing about Plus is on the live site
 *   pages  /plus, /terms and /refunds can be read, so that Paddle can review the site. Nothing is locked or sold.
 *   on     Hard and the added cards are locked, and Plus is on sale
 * A trial copy of the site (a pull request, a computer) always has the pages, and locks with ?plus=try in the address.
 *
 * One hash, "tingle:plus":
 *   c:CODE   { t: the number of the purchase at Paddle, d: the day, off: 1 after a refund }
 *   t:TXN    the code of that purchase, so that Paddle may tell us twice
 *   k:HASH   the code for the device that paid. Only that device knows the key behind the hash.
 *   n:CODE   how many other devices were opened with it
 * No name, email, address or child is in it.
 */
const trial = process.env.VERCEL_ENV !== "production";
const KEY = trial ? "tingle:plus:trial" : "tingle:plus";
const DEVICES = 10, A_MINUTE = 300, FRESH = 5 * 60;
// No I, L, O, 0 and 1, which look alike on paper.
const LETTERS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789", LONG = 10;

type Sale = { t: string; d: string; off?: 1 };
export const selling = trial || plus.stage === "on";
export const pagesOpen = trial || plus.stage !== "off";

const newCode = () => Array.from({ length: LONG }, () => LETTERS[randomInt(LETTERS.length)]).join("");
const codeOf = (x: unknown) => {
  const text = typeof x === "string" ? x.toUpperCase().replace(/[\s-]/g, "") : "";
  return text.length === LONG && [...text].every((c) => LETTERS.includes(c)) ? text : null;
};
const get = async (...fields: string[]) => run<(string | null)[]>("HMGET", KEY, ...fields);
const saleOf = (text: string | null) => { try { return text ? (JSON.parse(text) as Sale) : null; } catch { return null; } };

/** Makes the code of a purchase, or finds it again. null: the store does not answer. */
async function sell(txn: string, claim: string | null): Promise<string | null> {
  const mine = newCode(), first = await run<number>("HSETNX", KEY, `t:${txn}`, mine);
  if (first === null) return null;
  const code = first ? mine : (await get(`t:${txn}`))?.[0];
  if (!code) return null;
  // HSETNX here too: a late second notice must not open a code again that was refunded.
  if ((await run("HSETNX", KEY, `c:${code}`, JSON.stringify({ t: txn, d: new Date().toISOString().slice(0, 10) } satisfies Sale))) === null) return null;
  if (claim && (await run("HSETNX", KEY, `k:${claim}`, code)) === null) return null;
  if (trial) await run("EXPIRE", KEY, "86400");
  return code;
}

/** What the page needs to open the payment window. Both values are made to be public. */
export const till = (): Answer => (selling ? { status: 200, body: { price: plus.price, token: process.env.PADDLE_CLIENT_TOKEN ?? null, item: process.env.PADDLE_PRICE_ID ?? null, trial } } : { status: 404 });

export async function ask(input: Record<string, unknown>): Promise<Answer> {
  if (!selling) return { status: 404 };
  // A ceiling for the whole site, as for the rooms. It needs no address of anyone.
  const minute = `tingle:plusing:${Math.floor(Date.now() / 60000)}`, made = await run<number>("INCR", minute);
  if (made === null) return { status: 503 };
  if (made === 1) await run("EXPIRE", minute, "120");
  if (made > A_MINUTE) return { status: 429 };

  const key = typeof input.key === "string" && /^[A-Za-z0-9_-]{32,64}$/.test(input.key) ? createHash("sha256").update(input.key).digest("hex") : null;
  if (input.a === "claim" || (input.a === "try" && trial)) {
    if (!key) return { status: 400 };
    if (input.a === "try") return (await sell(`try_${key.slice(0, 20)}`, key)) ? { status: 204 } : { status: 503 };
    const row = await get(`k:${key}`);
    // 202: Paddle has not told us about the payment yet.
    return row ? (row[0] ? { status: 200, body: { code: row[0] } } : { status: 202 }) : { status: 503 };
  }
  if (input.a !== "open" && input.a !== "check") return { status: 400 };
  const code = codeOf(input.code);
  if (!code) return { status: 404 };
  const row = await get(`c:${code}`);
  if (!row) return { status: 503 };
  const sale = saleOf(row[0]);
  if (!sale) return { status: 404 };
  if (sale.off) return { status: 410 };
  if (input.a === "open") {
    const devices = await run<number>("HINCRBY", KEY, `n:${code}`, "1");
    if (devices === null) return { status: 503 };
    if (devices > DEVICES) return { status: 409 };
  }
  return { status: 200, body: { code } };
}

/** Paddle signs "time:body" with the secret of the notification address. There are two h1 while a secret is being changed. */
export function signed(header: string | null, raw: string, secret: string, now = Date.now() / 1000) {
  const parts = (header ?? "").split(";").map((p) => p.trim()), ts = parts.find((p) => p.startsWith("ts="))?.slice(3);
  if (!ts || !/^\d+$/.test(ts) || Math.abs(now - Number(ts)) > FRESH) return false;
  const right = createHmac("sha256", secret).update(`${ts}:${raw}`).digest();
  return parts.filter((p) => /^h1=[0-9a-f]{64}$/.test(p)).some((p) => timingSafeEqual(Buffer.from(p.slice(3), "hex"), right));
}

type Notice = { event_type?: string; data?: { id?: string; status?: string; action?: string; transaction_id?: string; custom_data?: { claim?: unknown } | null; items?: { price?: { id?: string } }[] } };

/** A notice from Paddle. Anything but 2xx makes Paddle send it again later. */
export async function hear(notice: Notice): Promise<Answer> {
  const d = notice.data ?? {}, ok: Answer = { status: 204 };
  if (notice.event_type === "transaction.completed") {
    // The same Paddle account may sell other things.
    if (!d.id || !d.items?.some((i) => i.price?.id && i.price.id === process.env.PADDLE_PRICE_ID)) return ok;
    const claim = d.custom_data?.claim;
    return (await sell(d.id, typeof claim === "string" && /^[0-9a-f]{64}$/.test(claim) ? claim : null)) ? ok : { status: 503 };
  }
  if (notice.event_type === "adjustment.created" || notice.event_type === "adjustment.updated") {
    const closes = d.action === "chargeback" || (d.action === "refund" && d.status === "approved"), opens = d.action === "chargeback_reverse";
    if (!d.transaction_id || (!closes && !opens)) return ok;
    const found = await get(`t:${d.transaction_id}`);
    if (!found) return { status: 503 };
    if (!found[0]) return ok;
    const row = await get(`c:${found[0]}`), sale = saleOf(row?.[0] ?? null);
    if (!row) return { status: 503 };
    if (!sale) return ok;
    const { off: _, ...rest } = sale;
    return (await run("HSET", KEY, `c:${found[0]}`, JSON.stringify(closes ? { ...rest, off: 1 } : rest))) === null ? { status: 503 } : ok;
  }
  return ok;
}
