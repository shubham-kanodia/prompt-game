import Link from "next/link";
import { peekPlayer } from "@/lib/session";
import { hasEntitlement } from "@/lib/entitlement";
import { rankName, rankForXp } from "@/lib/game/ranks";
import { signInGoogle, signOutAction } from "@/lib/actions/auth";

export default async function Nav() {
  const player = await peekPlayer();
  const owns = player ? await hasEntitlement(player.id) : false;
  const rank = player ? rankName(rankForXp(player.xp)) : null;

  return (
    <nav className="border-b-2 border-[color:var(--color-ink)]">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-x-5 gap-y-2 px-4 py-2.5 md:justify-between">
        {/* Left: brand + section links */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <Link href="/" className="stamp-title text-2xl leading-none">
            CRACKED
          </Link>
          <Link href="/precinct" className="label text-white hover:underline">
            Cases
          </Link>
          <Link href="/leaderboard" className="label text-white hover:underline">
            Leaderboard
          </Link>
        </div>

        {/* Right: status (rank + XP), access badge, account */}
        <div className="flex flex-wrap items-center gap-2.5">
          {player && (
            // Solid white pill: the brightest thing on the right so the eye
            // lands on the player's standing. Black text (never .label — that
            // forces white, which would vanish on white).
            <span
              className="inline-flex items-baseline gap-2 border-2 border-white bg-white px-2.5 py-1 text-black"
              title={`${rank} — ${player.xp} XP`}
            >
              {rank && (
                <span className="font-mono text-[11px] uppercase tracking-wide text-black/70">
                  {rank}
                </span>
              )}
              <span className="font-mono text-sm font-bold leading-none">
                {player.xp}
                <span className="text-black/60"> XP</span>
              </span>
            </span>
          )}

          {owns ? (
            <span
              className="inline-flex items-center gap-1 border-2 border-white px-2.5 py-1 font-mono text-[11px] uppercase tracking-wide text-white"
              title="You own the full game"
            >
              <span aria-hidden>★</span> Full access
            </span>
          ) : (
            <Link href="/paywall" className="btn btn--solid px-3 py-1 text-xs">
              Upgrade
            </Link>
          )}

          {player && !player.isAnonymous ? (
            <form action={signOutAction}>
              <button className="label text-white/70 hover:text-white">Sign out</button>
            </form>
          ) : (
            <form action={signInGoogle}>
              <button className="btn px-3 py-1 text-xs">Sign in</button>
            </form>
          )}
        </div>
      </div>
    </nav>
  );
}
