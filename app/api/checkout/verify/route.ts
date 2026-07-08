import { NextRequest } from "next/server";
import { createHmac, timingSafeEqual } from "crypto";
import { getPlayer } from "@/lib/session";
import { grantEntitlement } from "@/lib/entitlement";
import { rateLimit } from "@/lib/ratelimit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Confirm a Razorpay payment. The client posts the order id, payment id, and
// signature that Checkout returned; we recompute HMAC_SHA256(order|payment) with
// the key secret and only grant the entitlement on an exact match.
export async function POST(req: NextRequest) {
  const player = await getPlayer();

  // Match the checkout guard: the entitlement is granted to a real account only.
  if (player.isAnonymous) return json({ error: "sign_in_required" }, 401);

  const limited = await rateLimit(req, {
    route: "checkout_verify",
    userId: player.id,
    perUser: 15,
    perIp: 20,
    windowSec: 60,
  });
  if (!limited.ok) return json({ error: "rate_limited" }, 429);

  const body = (await req.json().catch(() => ({}))) as {
    razorpay_order_id?: string;
    razorpay_payment_id?: string;
    razorpay_signature?: string;
  };
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = body;
  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
    return json({ error: "bad_request" }, 400);
  }

  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!secret) return json({ error: "not_configured" }, 501);

  const expected = createHmac("sha256", secret)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest("hex");

  const a = Buffer.from(expected);
  const b = Buffer.from(razorpay_signature);
  const valid = a.length === b.length && timingSafeEqual(a, b);
  if (!valid) return json({ error: "invalid_signature" }, 400);

  await grantEntitlement(player.id, razorpay_payment_id);
  return json({ granted: true });
}

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}
