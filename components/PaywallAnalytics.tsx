"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";

// Fires `view_paywall` once when the paywall renders. The `signed_in` param splits
// the funnel at the login gate: anonymous viewers must sign in before they can pay,
// so the drop between signed_in=false views and begin_checkout is the login cost.
export default function PaywallAnalytics({ signedIn }: { signedIn: boolean }) {
  useEffect(() => {
    track("view_paywall", { signed_in: signedIn });
  }, [signedIn]);
  return null;
}
