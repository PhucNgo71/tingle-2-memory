import { addOne, isKind } from "../../../lib/count";

/** The game sends one letter: p when a device starts its first game, g when a game is finished. */
export async function POST(request: Request) {
  // Only our own pages may count.
  if (request.headers.get("sec-fetch-site") !== "same-origin") return new Response(null, { status: 403 });
  if (Number(request.headers.get("content-length") ?? 0) > 1) return new Response(null, { status: 400 });
  const kind = await request.text();
  if (!isKind(kind)) return new Response(null, { status: 400 });
  return new Response(null, { status: (await addOne(kind)) ? 204 : 202 });
}
