import { addWish } from "../../../lib/wish";
import { body, reply } from "../../../lib/ask";

/** A grown-up asks for news about the paper puzzles and the game. */
export async function POST(request: Request) {
  const input = await body(request);
  return "status" in input ? reply(input) : reply(await addWish(input.data));
}
