import { NextRequest } from "next/server";
import { getPlayer } from "@/lib/session";
import { grantEntitlement, hasEntitlement } from "@/lib/entitlement";
import { rateLimit } from "@/lib/ratelimit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// One-time unlock of every case from level 4 onward. Amount is in the currency's
// smallest unit, so 999 = $9.99.
const AMOUNT = 999;
const CURRENCY = "USD";

// PAYMENTS_MODE=razorpay: create a Razorpay Order and hand the client what it
// needs to open Checkout; the payment is confirmed later at /api/checkout/verify.
// PAYMENTS_MODE=stub (local dev): grant the entitlement immediately, no charge.
export async function POST(req: NextRequest) {
  const player = await getPlayer();

  // Purchases must be tied to a real account so the unlock is recoverable across
  // devices and can be matched to a payment for support. No anonymous checkout.
  if (player.isAnonymous) return json({ error: "sign_in_required" }, 401);

  const limited = await rateLimit(req, {
    route: "checkout",
    userId: player.id,
    perUser: 10,
    perIp: 15,
    windowSec: 60,
  });
  if (!limited.ok) return json({ error: "rate_limited" }, 429);

  // Already unlocked: nothing to charge.
  if (await hasEntitlement(player.id)) return json({ granted: true, already: true });

  if (process.env.PAYMENTS_MODE === "razorpay") {
    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!keyId || !keySecret) return json({ error: "not_configured" }, 501);

    const auth = Buffer.from(`${keyId}:${keySecret}`).toString("base64");
    const res = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: {
        Authorization: `Basic ${auth}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        amount: AMOUNT,
        currency: CURRENCY,
        receipt: `cracked_${player.id.slice(0, 8)}_${Date.now()}`,
        notes: { userId: player.id, product: "full_game" },
      }),
    });
    if (!res.ok) return json({ error: "order_failed" }, 502);
    const order = (await res.json()) as { id: string };
    return json({ orderId: order.id, keyId, amount: AMOUNT, currency: CURRENCY });
  }

  await grantEntitlement(player.id, "stub");
  return json({ granted: true });
}

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}
