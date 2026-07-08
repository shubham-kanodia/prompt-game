import "server-only";

// Promo codes for the full-game unlock. Source of truth for price + use cap;
// how many times each has actually been used is counted from the
// `promo_redemptions` table (lib/promo.ts). Editing codes = edit this file and
// redeploy. Lookups are case-insensitive (codes are stored uppercased here).
//
//   priceUsd: 0  -> free grant, no Whop charge at all.
//   priceUsd: N  -> a Whop checkout at $N instead of the full $9.99.
//   maxUses      -> total redemptions allowed across all users.
export type Promo = { priceUsd: number; maxUses: number };

export const PROMOS: Record<string, Promo> = {
  CRACKEDDETECTIVE10: { priceUsd: 1, maxUses: 10 },
  CRACKEDDETECTIVEGETSFREE: { priceUsd: 0, maxUses: 10 },
};

/** Normalise user input to the stored code form (trim + uppercase). */
export function normalizePromo(code: string): string {
  return code.trim().toUpperCase();
}
