import { NextRequest } from "next/server";
import { getPlayer } from "@/lib/session";
import { grantEntitlement } from "@/lib/entitlement";
import { rateLimit } from "@/lib/ratelimit";
import { whop, PRICE_FULL_USD } from "@/lib/whop";
import { assertRedeemable, lookupPromo, recordRedemption } from "@/lib/promo";
import { sendServerPurchase } from "@/lib/analytics-server";
import { parseGaClientId } from "@/lib/ga-client-id";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Confirm a Whop payment server-to-server. The client posts the receipt/payment
// id the embed returned; we fetch it from Whop and only grant the entitlement
// when it is paid, belongs to this account (metadata.userId), and matches the
// expected price (and promo code, if one was used).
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
    paymentId?: string;
    code?: string;
  };
  const paymentId = typeof body.paymentId === "string" ? body.paymentId : "";
  const rawCode = typeof body.code === "string" ? body.code.trim() : "";
  if (!paymentId) return json({ error: "bad_request" }, 400);

  // A promo, if supplied, must still be redeemable by this user.
  let code: string | undefined;
  let expectedUsd = PRICE_FULL_USD;
  if (rawCode) {
    const found = lookupPromo(rawCode);
    if (!found) return json({ error: "promo_invalid" }, 400);
    const check = await assertRedeemable(rawCode, player.id);
    if (!check.ok) return json({ error: check.reason }, 400);
    code = check.code;
    expectedUsd = check.promo.priceUsd;
  }

  // Fetch the payment from Whop.
  let pay;
  try {
    pay = await whop.payments.retrieve(paymentId);
  } catch {
    return json({ error: "invalid_payment" }, 400);
  }

  // Must be settled.
  if (pay.status !== "paid" && !pay.paid_at) {
    return json({ error: "invalid_payment" }, 400);
  }
  // Must belong to this account (metadata was set when the session was created).
  const meta = (pay.metadata ?? {}) as Record<string, unknown>;
  if (meta.userId !== player.id) return json({ error: "wrong_user" }, 400);
  // If a promo was claimed, the payment must have carried that same code.
  if (code && meta.code !== code) return json({ error: "promo_invalid" }, 400);
  // Amount must match what this purchase should have cost (subtotal excludes
  // buyer fees, so it equals the plan price). Tolerate rounding.
  const paid = pay.subtotal;
  if (paid != null && Math.abs(paid - expectedUsd) > 0.01) {
    return json({ error: "amount_mismatch" }, 400);
  }

  if (code) await recordRedemption(code, player.id, paymentId);
  await grantEntitlement(player.id, paymentId);

  // Server-side GA4 purchase: the authoritative revenue signal (survives ad
  // blockers). Same transaction_id as the client event so GA4 dedupes. Only for
  // real paid amounts; free/promo grants are $0 and tracked client-side only.
  if (expectedUsd > 0) {
    const clientId = parseGaClientId(req.headers.get("cookie") ?? "");
    await sendServerPurchase({
      clientId,
      transactionId: paymentId,
      valueUsd: expectedUsd,
      coupon: code,
    });
  }

  return json({ granted: true });
}

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}
