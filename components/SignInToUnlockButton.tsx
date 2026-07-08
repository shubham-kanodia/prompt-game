"use client";

import { track } from "@/lib/analytics";

// The paywall's "Sign in to unlock" button. Kept as its own client component so it
// can fire `sign_in_from_paywall` on click (the login-before-payment gate) while
// still submitting the parent server-action <form> that starts Google sign-in.
export default function SignInToUnlockButton() {
  return (
    <button
      type="submit"
      onClick={() => track("sign_in_from_paywall")}
      className="btn btn--solid px-6 py-3 text-sm"
    >
      Sign in to unlock
    </button>
  );
}
