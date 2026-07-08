import { NextRequest } from "next/server";
import { getPlayer } from "@/lib/session";
import { grantEntitlement, hasEntitlement } from "@/lib/entitlement";
import { rateLimit } from "@/lib/ratelimit";
import { whop, WHOP_COMPANY_ID, PRICE_FULL_USD, WHOP_CURRENCY } from "@/lib/whop";
import { assertRedeemable, recordRedemption } from "@/lib/promo";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// PAYMENTS_MODE=whop: create a Whop checkout session (an inline one-time plan)
// and hand the client the session + plan ids for the embedded checkout; the
// payment is confirmed later at /api/checkout/verify. An optional promo `code`
// either drops the price (e.g. $1) or, when free, grants immediately here.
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

  const body = (await req.json().catch(() => ({}))) as { code?: string };
  const rawCode = typeof body.code === "string" ? body.code.trim() : "";

  // Resolve a promo code if one was entered.
  let code: string | undefined;
  let priceUsd = PRICE_FULL_USD;
  if (rawCode) {
    const check = await assertRedeemable(rawCode, player.id);
    if (!check.ok) return json({ error: check.reason }, 400);
    code = check.code;
    priceUsd = check.promo.priceUsd;

    // Free promo: no charge. Record the use and grant right here.
    if (priceUsd <= 0) {
      await recordRedemption(code, player.id);
      await grantEntitlement(player.id, `promo:${code}`);
      return json({ granted: true });
    }
  }

  // Stub mode (local dev): grant immediately, no Whop call.
  if (process.env.PAYMENTS_MODE !== "whop") {
    if (code) await recordRedemption(code, player.id);
    await grantEntitlement(player.id, code ? `promo:${code}` : "stub");
    return json({ granted: true });
  }

  if (!process.env.WHOP_API_KEY || !WHOP_COMPANY_ID) {
    return json({ error: "not_configured" }, 501);
  }

  // Create a Whop checkout session with an inline one-time plan at the resolved
  // price. userId + code travel in metadata so the verify route can bind the
  // payment back to this account and promo.
  try {
    const cfg = await whop.checkoutConfigurations.create({
      plan: {
        company_id: WHOP_COMPANY_ID,
        currency: WHOP_CURRENCY,
        plan_type: "one_time",
        initial_price: priceUsd,
      },
      metadata: { userId: player.id, product: "full_game", code: code ?? "" },
    });
    if (!cfg.plan?.id) return json({ error: "order_failed" }, 502);
    return json({ sessionId: cfg.id, planId: cfg.plan.id, amount: priceUsd, code: code ?? null });
  } catch {
    return json({ error: "order_failed" }, 502);
  }
}

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}
