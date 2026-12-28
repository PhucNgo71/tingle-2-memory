/** Two totals and nothing else: devices that started a game, and games finished. No name, place, time or address is stored. */
const KEYS = { p: "tingle:players", g: "tingle:games" };
export type Kind = keyof typeof KEYS;
export const isKind = (text: string): text is Kind => Object.hasOwn(KEYS, text);

export async function redis<T>(command: string[]): Promise<T | null> {
  // The store "tingle-rooms" is connected with the prefix TINGLE_ROOMS_.
  const url = process.env.TINGLE_ROOMS_KV_REST_API_URL ?? process.env.KV_REST_API_URL;
  const token = process.env.TINGLE_ROOMS_KV_REST_API_TOKEN ?? process.env.KV_REST_API_TOKEN;
  if (!url || !token) return null;
  try {
    const answer = await fetch(url, { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify(command), cache: "no-store", signal: AbortSignal.timeout(4000) });
    return answer.ok ? ((await answer.json()) as { result: T }).result : null;
  } catch { return null; }
}

/** False when nothing was counted: the store is not connected, or this is a trial copy of the site. */
export const addOne = async (kind: Kind) => {
  if (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production") return false;
  return (await redis<number>(["INCR", KEYS[kind]])) !== null;
};
/** null when the store is not connected or does not answer. */
export const totals = async () => {
  const row = await redis<(string | null)[]>(["MGET", KEYS.p, KEYS.g]);
  return row && { players: Number(row[0] ?? 0), games: Number(row[1] ?? 0) };
};
