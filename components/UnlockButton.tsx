"use client";

import { useState } from "react";

// Razorpay one-time unlock ($9.99). Creates an order, opens Razorpay Checkout,
// then confirms the payment server-side before the badge upgrades. In stub mode
// (local dev) the checkout call grants immediately and we skip the modal.
type RazorpayResponse = {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
};

declare global {
  interface Window {
    // Razorpay is loaded from their CDN at click time.
    Razorpay?: new (options: Record<string, unknown>) => {
      open: () => void;
      on: (event: string, cb: () => void) => void;
    };
  }
}

function loadRazorpay(): Promise<boolean> {
  return new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js";
    s.onload = () => resolve(true);
    s.onerror = () => resolve(false);
    document.body.appendChild(s);
  });
}

export default function UnlockButton() {
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function finish() {
    setDone(true);
    setTimeout(() => (location.href = "/precinct"), 900);
  }
  function fail(msg: string) {
    setBusy(false);
    setError(msg);
  }

  async function unlock() {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", { method: "POST" });
      const data = await res.json();

      // Purchases require a signed-in account.
      if (data.error === "sign_in_required") {
        return fail("Please sign in first to unlock.");
      }
      // Stub mode or already owned: no modal.
      if (data.granted) return finish();
      if (!data.orderId) return fail("Checkout is not available right now.");

      const ready = await loadRazorpay();
      if (!ready || !window.Razorpay) {
        return fail("Could not reach the payment window. Check your connection.");
      }

      const rzp = new window.Razorpay({
        key: data.keyId,
        order_id: data.orderId,
        amount: data.amount,
        currency: data.currency,
        name: "CRACKED",
        description: "Unlock every case from level 4 to the finale",
        theme: { color: "#000000" },
        handler: async (resp: RazorpayResponse) => {
          setBusy(true);
          try {
            const v = await fetch("/api/checkout/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(resp),
            });
            const vd = await v.json();
            if (vd.granted) finish();
            else fail("We could not confirm the payment. If you were charged, contact us.");
          } catch {
            fail("We could not confirm the payment. If you were charged, contact us.");
          }
        },
        modal: { ondismiss: () => setBusy(false) },
      });
      rzp.on("payment.failed", () => fail("The payment did not go through."));
      rzp.open();
      // Modal is open: keep busy true; handler or ondismiss will reset it.
    } catch {
      fail("Something went wrong. Please try again.");
    }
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

  return (
    <span className="inline-flex flex-col gap-2">
      <button
        onClick={unlock}
        disabled={busy}
        className="btn btn--solid px-6 py-3 text-sm disabled:opacity-50"
      >
        {busy ? (
          <span>
            Please wait<span className="tty-caret" />
          </span>
        ) : (
          "Unlock everything for $9.99"
        )}
      </button>
      {error && (
        <span className="text-xs text-[color:var(--color-carbon)]">{error}</span>
      )}
    </span>
  );
}
