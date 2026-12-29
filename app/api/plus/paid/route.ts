import { reply } from "../../../../lib/ask";
import { hear, selling, signed } from "../../../../lib/plus";

/** Paddle tells us about a payment or a refund. Only a notice with Paddle's signature counts. */
export async function POST(request: Request) {
  const secret = process.env.PADDLE_WEBHOOK_SECRET;
  if (!selling || !secret) return reply({ status: 404 });
  if (Number(request.headers.get("content-length") ?? 0) > 200_000) return reply({ status: 413 });
  const raw = await request.text();
  if (!signed(request.headers.get("paddle-signature"), raw, secret)) return reply({ status: 401 });
  try { return reply(await hear(JSON.parse(raw))); } catch { return reply({ status: 400 }); }
}
