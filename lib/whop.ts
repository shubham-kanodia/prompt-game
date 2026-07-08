import "server-only";
import Whop from "@whop/sdk";

// One Whop client per server process. The SDK adds the "Bearer " prefix itself
// (Authorization: `Bearer ${apiKey}`), so we pass the raw key from .env and strip
// any accidental "Bearer " a user may have pasted to avoid a doubled prefix.
const globalForWhop = globalThis as unknown as { _whop?: Whop };

function makeClient(): Whop {
  const key = process.env.WHOP_API_KEY;
  if (!key) throw new Error("WHOP_API_KEY is not set");
  const apiKey = key.replace(/^Bearer\s+/i, "").trim();
  return new Whop({ apiKey });
}

export const whop: Whop =
  globalForWhop._whop ?? (globalForWhop._whop = makeClient());

// The company the inline one-time plan is created under. From the Whop dashboard
// (Settings). Required by checkoutConfigurations.create.
export const WHOP_COMPANY_ID = process.env.WHOP_COMPANY_ID ?? "";

// Full-game unlock price in USD (dollars, not cents — Whop plan prices are in the
// plan's base currency, e.g. 9.99 for $9.99).
export const PRICE_FULL_USD = 9.99;
export const WHOP_CURRENCY = "usd" as const;
