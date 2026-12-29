import { body, reply } from "../../../lib/ask";
import { ask, till } from "../../../lib/plus";

export const dynamic = "force-dynamic";

/** What the payment window needs. */
export const GET = () => reply(till());

/** The code of a purchase on this device, or a code typed on another one. */
export async function POST(request: Request) {
  const input = await body(request);
  return "status" in input ? reply(input) : reply(await ask(input.data));
}
