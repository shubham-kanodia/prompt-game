"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { track } from "@/lib/analytics";

// Whop embedded checkout is client-only; load it lazily so it never runs on the
// server and only ships when the player actually starts a purchase.
const WhopCheckoutEmbed = dynamic(
  () => import("@whop/checkout/react").then((m) => m.WhopCheckoutEmbed),
  { ssr: false },
);

// Whop one-time unlock ($9.99, or less with a promo code). A code is applied
// first (validated server-side, price shown), then the unlock creates a Whop
// checkout session which opens in a popup overlay. On completion we confirm the
// payment server-side before the badge upgrades. A free promo (or stub mode /
// already-owned) grants immediately and skips the popup.
type CheckoutSession = { sessionId: string; planId: string; code: string | null };
type Applied = { code: string; priceUsd: number };

const FULL_PRICE = 9.99;

const PROMO_MESSAGES: Record<string, string> = {
  promo_invalid: "That code isn't valid.",
  promo_exhausted: "That code has been fully used.",
  promo_already_used: "You've already used that code.",
  already_owned: "You already own the full game.",
  sign_in_required: "Please sign in first to unlock.",
  rate_limited: "Too many attempts. Please wait a minute and try again.",
};

function priceLabel(usd: number): string {
  return usd <= 0 ? "free" : `$${usd.toFixed(2)}`;
}

export default function UnlockButton() {
  const [code, setCode] = useState("");
  const [applied, setApplied] = useState<Applied | null>(null);
  const [applying, setApplying] = useState(false);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [session, setSession] = useState<CheckoutSession | null>(null);

  // Lock background scroll while the checkout popup is open.
  useEffect(() => {
    if (!session) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [session]);

  function finish() {
    setDone(true);
    setTimeout(() => (location.href = "/precinct"), 900);
  }

  // The GA4 `purchase` conversion. Non-revenue grants (free promo, stub,
  // already-owned) report value 0 so revenue reflects real money only; a paid
  // grant carries the Whop payment id as transaction_id, which GA4 dedupes
  // against the server-side purchase fired from /api/checkout/verify.
  function trackPurchase(transactionId: string, valueUsd: number, coupon?: string) {
    track("purchase", {
      transaction_id: transactionId,
      value: valueUsd,
      currency: "USD",
      coupon,
    });
  }
  function fail(msg: string) {
    setBusy(false);
    setError(msg);
  }

  async function applyCode() {
    const c = code.trim();
    if (!c || applying) return;
    setApplying(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout/promo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: c }),
      });
      const data = await res.json();
      track("promo_apply", {
        coupon: (data.code ?? c).toUpperCase(),
        valid: Boolean(data.ok),
        value: data.ok ? data.priceUsd : undefined,
      });
      if (data.ok) {
        setApplied({ code: data.code, priceUsd: data.priceUsd });
      } else {
        setApplied(null);
        setError(PROMO_MESSAGES[data.reason] ?? "That code isn't valid.");
      }
    } catch {
      setError("Could not check that code. Please try again.");
    }
    setApplying(false);
  }

  function removeCode() {
    setApplied(null);
    setCode("");
    setError(null);
  }

  async function unlock() {
    setBusy(true);
    setError(null);
    setSession(null);
    // Prefer an applied code; fall back to any un-applied text in the box so a
    // player who skipped "Apply" still gets the discount (checkout re-validates).
    const useCode = applied?.code ?? (code.trim() || undefined);
    const checkoutPrice = applied ? applied.priceUsd : FULL_PRICE;
    // Started checkout. The drop from here to `purchase` is the payment funnel.
    track("begin_checkout", {
      value: checkoutPrice,
      currency: "USD",
      coupon: useCode?.toUpperCase(),
    });
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: useCode }),
      });
      const data = await res.json();

      if (data.error) {
        return fail(PROMO_MESSAGES[data.error] ?? "Checkout is not available right now.");
      }
      // Stub mode, already owned, or a free promo: no payment window. A $0 grant,
      // so value 0 (keeps free unlocks out of revenue). Skip already-owned: that
      // is not a new conversion.
      if (data.granted) {
        if (!data.already) {
          trackPurchase(useCode ? `free:${useCode.toUpperCase()}` : "stub", 0, useCode?.toUpperCase());
        }
        return finish();
      }
      if (!data.sessionId || !data.planId) {
        return fail("Checkout is not available right now.");
      }
      // Open the embedded Whop checkout in the popup overlay.
      setSession({ sessionId: data.sessionId, planId: data.planId, code: data.code ?? null });
    } catch {
      fail("Something went wrong. Please try again.");
    }
  }

  async function onComplete(_planId: string, receiptId?: string) {
    if (!receiptId) {
      return fail("We could not confirm the payment. If you were charged, contact us.");
    }
    setBusy(true);
    try {
      const v = await fetch("/api/checkout/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ paymentId: receiptId, code: session?.code ?? undefined }),
      });
      const vd = await v.json();
      if (vd.granted) {
        // Real paid conversion. transaction_id = the Whop payment id, matched by
        // the server-side purchase so GA4 counts it once.
        trackPurchase(
          receiptId,
          applied ? applied.priceUsd : FULL_PRICE,
          session?.code?.toUpperCase(),
        );
        setSession(null);
        finish();
      } else {
        fail("We could not confirm the payment. If you were charged, contact us.");
      }
    } catch {
      fail("We could not confirm the payment. If you were charged, contact us.");
    }
  }

  function closePopup() {
    setSession(null);
    setBusy(false);
  }

  if (done) {
    return (
      <span
        className="inline-block border-2 border-[color:var(--color-ink)] bg-[color:var(--color-paper)] px-4 py-2 font-[family-name:var(--font-special-elite)] text-lg text-[color:var(--color-ink)]"
        style={{ boxShadow: "3px 3px 0 #000, 4px 4px 0 #fff" }}
      >
        BADGE UPGRADED
      </span>
    );
  }

  const price = applied ? applied.priceUsd : FULL_PRICE;
  const unlockLabel =
    price <= 0 ? "Unlock everything for free" : `Unlock everything for ${priceLabel(price)}`;

  return (
    <div className="flex w-full flex-col gap-3">
      {/* Promo code: input with an Apply button on its right. */}
      <div className="flex flex-col gap-1">
        <span className="label text-[color:var(--color-carbon)]">Have a code?</span>
        <div className="flex items-stretch gap-2">
          <input
            value={code}
            onChange={(e) => setCode(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !applied) {
                e.preventDefault();
                applyCode();
              }
            }}
            placeholder="Promo code (optional)"
            disabled={busy || applying || Boolean(applied)}
            className="min-w-0 flex-1 border-2 border-[color:var(--color-ink)] bg-[color:var(--color-paper)] px-3 py-2 text-sm uppercase text-[color:var(--color-ink)] placeholder:normal-case placeholder:text-[color:var(--color-carbon)] disabled:opacity-60"
          />
          {applied ? (
            <button
              type="button"
              onClick={removeCode}
              disabled={busy}
              className="btn shrink-0 px-4 py-2 text-xs disabled:opacity-50"
            >
              Remove
            </button>
          ) : (
            <button
              type="button"
              onClick={applyCode}
              disabled={busy || applying || !code.trim()}
              className="btn shrink-0 px-4 py-2 text-xs disabled:opacity-50"
            >
              {applying ? "Checking" : "Apply"}
            </button>
          )}
        </div>
        {applied && (
          <span className="text-xs text-[color:var(--color-carbon)]">
            {applied.priceUsd <= 0
              ? `Code ${applied.code} applied. This unlocks the full game for free.`
              : `Code ${applied.code} applied. You pay ${priceLabel(applied.priceUsd)} instead of ${priceLabel(FULL_PRICE)}.`}
          </span>
        )}
      </div>

      {/* Unlock button, full width, below the promo row. */}
      <button
        onClick={unlock}
        disabled={busy}
        className="btn btn--solid w-full px-6 py-3 text-sm disabled:opacity-50"
      >
        {busy ? (
          <span>
            Please wait<span className="tty-caret" />
          </span>
        ) : (
          unlockLabel
        )}
      </button>

      {error && !session && (
        <span className="text-xs text-[color:var(--color-carbon)]">{error}</span>
      )}

      {/* Checkout popup overlay. */}
      {session && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Complete your purchase"
          onClick={closePopup}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-md flex-col overflow-hidden bg-white"
            style={{ boxShadow: "6px 6px 0 rgba(255,255,255,0.9)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-black/15 px-4 py-2">
              <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-wide text-black">
                Secure checkout - {priceLabel(price)}
              </span>
              <button
                type="button"
                onClick={closePopup}
                aria-label="Close checkout"
                className="px-2 text-lg leading-none text-black hover:opacity-60"
              >
                &#10005;
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto">
              <WhopCheckoutEmbed
                sessionId={session.sessionId}
                planId={session.planId}
                theme="light"
                skipRedirect
                onComplete={onComplete}
              />
            </div>
            {error && (
              <div className="border-t border-black/15 px-4 py-2 text-xs text-black">
                {error}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
