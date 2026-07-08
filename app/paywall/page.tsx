import Link from "next/link";
import UnlockButton from "@/components/UnlockButton";

// The paywall styled as a precinct transfer letter (DOCS §10.1). Stub checkout
// grants entitlement without a charge; real Stripe drops in later.
export default function Paywall() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center px-4 py-10">
      <div className="paper w-full rounded-sm p-8">
        <div className="label text-[color:var(--color-carbon)]">City Police Department</div>
        <div className="stamp-title mt-2 text-3xl">Unlock the full game</div>
        <div className="mt-6 space-y-4 font-serif leading-relaxed">
          <p>
            Get access to all the remaining cases. 
            Unlocking also gives you the 2 player co-op cases, five interrogations a day
            instead of one, and double the questions in every case.
          </p>
          <p className="font-semibold">
            Pay once. $9.99. You get every case from level 4 to the finale, forever. No
            monthly fee. No hint packs to buy.
          </p>
        </div>

        <div className="mt-8 flex items-center gap-3">
          <UnlockButton />
          <Link href="/precinct" className="text-xs text-[color:var(--color-carbon)] underline">
            Maybe later
          </Link>
        </div>
      </div>
    </main>
  );
}
