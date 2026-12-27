import { openRoom } from "../../../lib/room";
import { body, reply } from "../../../lib/ask";

/** A teacher opens a room with the words and the level. */
export async function POST(request: Request) {
  const input = await body(request);
  return "status" in input ? reply(input) : reply(await openRoom(input.data));
}
