import { parseGaClientId } from "./ga-client-id";

// Client-side GA4 event tracking. One typed entry point so every call site uses
// the same event names and params.
//
// The GA script is mounted once in app/layout.tsx via @next/third-parties, which
// creates window.dataLayer + window.gtag in an afterInteractive script. That means
// an event fired at component mount (e.g. view_paywall) can run *before* gtag
// exists. We do NOT use sendGAEvent for this reason: it drops events when the
// dataLayer isn't ready yet. Instead we push via window.gtag and, if GA hasn't
// initialized, retry briefly until it has — by which point the init script's
// config call is already queued, so ordering stays correct.
//
// Page views are handled by GA4 Enhanced Measurement (load + SPA history
// navigations), so we never send page_view manually — that would double-count.

// The funnel events, from first visit through purchase. Keeping this a closed
// union means a typo (or an un-planned event) fails the build.
export type GaEvent =
  | "game_start" // opened/started a case run
  | "first_question" // asked the first question in a run (activation)
  | "game_complete" // filed the report (finished a case)
  | "paywall_hit" // blocked by a locked case or the daily limit
  | "view_paywall" // landed on the paywall
  | "sign_in_from_paywall" // clicked sign-in on the paywall (the login gate)
  | "begin_checkout" // clicked Unlock / started payment
  | "purchase" // payment confirmed / entitlement granted
  | "promo_apply"; // applied a promo code

type GaParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (command: "event", eventName: string, params?: GaParams) => void;
  }
}

function push(event: GaEvent, params: GaParams): boolean {
  if (typeof window === "undefined") return true; // nothing to do on the server
  if (window.dataLayer && typeof window.gtag === "function") {
    window.gtag("event", event, params);
    return true;
  }
  return false;
}

// Fire a GA4 event. Undefined params are dropped so we don't send empty keys.
// If GA is not yet initialized, retry for up to ~5s; if it never initializes
// (GA disabled, or blocked by the browser) the retries simply expire — a no-op.
export function track(event: GaEvent, params: GaParams = {}): void {
  if (typeof window === "undefined") return;
  const clean: GaParams = {};
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined) clean[k] = v;
  }
  if (push(event, clean)) return;
  let tries = 0;
  const id = window.setInterval(() => {
    if (push(event, clean) || ++tries > 50) window.clearInterval(id);
  }, 100);
}

// Read the GA client id from the `_ga` cookie, used to stitch the server-side
// purchase event to the same GA user. Returns undefined if GA has not set the
// cookie yet (e.g. blocked).
export function getGaClientId(): string | undefined {
  if (typeof document === "undefined") return undefined;
  return parseGaClientId(document.cookie);
}

export { parseGaClientId };
