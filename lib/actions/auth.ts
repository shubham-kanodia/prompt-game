"use server";

import { signIn, signOut } from "@/lib/auth";

export async function signInGoogle() {
  await signIn("google", { redirectTo: "/precinct" });
}

export async function signOutAction() {
  await signOut({ redirectTo: "/" });
}
