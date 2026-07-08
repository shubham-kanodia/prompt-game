"use server";

import { signIn, signOut } from "@/lib/auth";

export async function signInGoogle() {
  await signIn("google", { redirectTo: "/precinct" });
}

// Sign in and return to the paywall so the player can pay right after logging in.
export async function signInGoogleToPaywall() {
  await signIn("google", { redirectTo: "/paywall" });
}

export async function signOutAction() {
  await signOut({ redirectTo: "/" });
}
