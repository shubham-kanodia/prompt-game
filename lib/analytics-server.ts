import "server-only";

// Server-side GA4 purchase tracking via the Measurement Protocol. The client-side
// purchase event (in UnlockButton) can be dropped by ad-blockers/privacy browsers,
// so we also send it from the trusted verify route. Both events carry the same
// transaction_id (the Whop payment id), which GA4 uses to dedupe — so a purchase
// tracked by both the browser and the server is still counted once.
//
// This is a silent no-op until GA_API_SECRET is set (generate it in GA Admin ->
// Data Streams -> the web stream -> Measurement Protocol API secrets). It never
// throws into the request path: a GA outage must not fail a real purchase.

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const GA_API_SECRET = process.env.GA_API_SECRET;
const MP_ENDPOINT = "https://www.google-analytics.com/mp/collect";

type ServerPurchase = {
  // GA client id from the buyer's `_ga` cookie (see parseGaClientId). When the
  // cookie is missing we fall back to a synthetic id so the event still lands,
  // though it won't join the buyer's other sessions.
  clientId: string | undefined;
  transactionId: string;
  valueUsd: number;
  coupon?: string;
};

export async function sendServerPurchase({
  clientId,
  transactionId,
  valueUsd,
  coupon,
}: ServerPurchase): Promise<void> {
  if (!GA_ID || !GA_API_SECRET) return; // not configured -> no-op

  const body = {
    client_id: clientId || `server.${transactionId}`,
    events: [
      {
        name: "purchase",
        params: {
          transaction_id: transactionId,
          value: valueUsd,
          currency: "USD",
          ...(coupon ? { coupon } : {}),
          items: [
            {
              item_id: "full_game",
              item_name: "CRACKED full game",
              price: valueUsd,
              quantity: 1,
            },
          ],
        },
      },
    ],
  };

  try {
    const url = `${MP_ENDPOINT}?measurement_id=${encodeURIComponent(GA_ID)}&api_secret=${encodeURIComponent(GA_API_SECRET)}`;
    await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  } catch {
    // Analytics must never break checkout. Swallow.
  }
}
