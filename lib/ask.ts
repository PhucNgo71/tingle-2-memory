import type { Answer } from "./room";

/** Reads a small JSON object that one of our own pages sent. */
export async function body(request: Request): Promise<{ data: Record<string, unknown> } | { status: number }> {
  if (request.headers.get("sec-fetch-site") !== "same-origin") return { status: 403 };
  if (Number(request.headers.get("content-length") ?? 0) > 1000) return { status: 413 };
  const text = await request.text();
  if (text.length > 1000) return { status: 413 };
  try { const data: unknown = JSON.parse(text); return data && typeof data === "object" && !Array.isArray(data) ? { data: data as Record<string, unknown> } : { status: 400 }; } catch { return { status: 400 }; }
}
export const reply = ({ status, body }: Answer) => (body === undefined ? new Response(null, { status, headers: { "Cache-Control": "no-store" } }) : Response.json(body, { status, headers: { "Cache-Control": "no-store" } }));
