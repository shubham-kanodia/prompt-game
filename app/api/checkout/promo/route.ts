import { NextRequest } from "next/server";
import { getPlayer } from "@/lib/session";
import { rateLimit } from "@/lib/ratelimit";
import { assertRedeemable } from "@/lib/promo";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Validate a promo code and return the price it would give, WITHOUT any side
// effect (no Whop session, no grant, no redemption recorded). Powers the paywall
// "Apply" button so the discounted price can be shown before the player pays.
export async function POST(req: NextRequest) {
  const player = await getPlayer();

  // Codes are redeemed against a real account, so previewing needs one too.
  if (player.isAnonymous) return json({ ok: false, reason: "sign_in_required" }, 401);

  const limited = await rateLimit(req, {
    route: "checkout_promo",
    userId: player.id,
    perUser: 20,
    perIp: 30,
    windowSec: 60,
  });
  if (!limited.ok) return json({ ok: false, reason: "rate_limited" }, 429);

  const body = (await req.json().catch(() => ({}))) as { code?: string };
  const code = typeof body.code === "string" ? body.code.trim() : "";
  if (!code) return json({ ok: false, reason: "promo_invalid" }, 400);

  const check = await assertRedeemable(code, player.id);
  if (!check.ok) return json({ ok: false, reason: check.reason }, 200);

  return json({ ok: true, code: check.code, priceUsd: check.promo.priceUsd });
}

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}
