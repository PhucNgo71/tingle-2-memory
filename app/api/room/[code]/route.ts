import { isCode, lookAt, move } from "../../../../lib/room";
import { body, reply } from "../../../../lib/ask";

type Context = { params: Promise<{ code: string }> };

/** What the room looks like now. Every device in the room asks for it again and again. */
export async function GET(_request: Request, { params }: Context) {
  const { code } = await params;
  if (!isCode(code)) return reply({ status: 404 });
  const room = await lookAt(code);
  if (!room) return reply({ status: room === null ? 404 : 503 });
  // The host keeps the answer for one second, so a whole class costs the store about one question a second.
  return Response.json(room, { headers: { "Cache-Control": "no-store", "Vercel-CDN-Cache-Control": "max-age=1" } });
}

/** A player joins or got a word right; the teacher starts, ends, removes a player or closes the room. */
export async function POST(request: Request, { params }: Context) {
  const { code } = await params, input = await body(request);
  if (!isCode(code)) return reply({ status: 404 });
  return "status" in input ? reply(input) : reply(await move(code, input.data));
}
