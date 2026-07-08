import Link from "next/link";
import { peekPlayer } from "@/lib/session";
import { hasEntitlement } from "@/lib/entitlement";
import { rankName } from "@/lib/game/ranks";
import { signInGoogle, signOutAction } from "@/lib/actions/auth";

export default async function Nav() {
  const player = await peekPlayer();
  const owns = player ? await hasEntitlement(player.id) : false;

  return (
    <nav className="border-b border-[color:var(--color-carbon)]/40">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-2 md:justify-between">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
        <Link href="/" className="stamp-title text-xl">
          CRACKED
        </Link>
        <Link href="/precinct" className="label text-[color:var(--color-paper)]">
          Cases
        </Link>
        <Link href="/leaderboard" className="label text-[color:var(--color-paper)]">
          Leaderboard
        </Link>
      </div>
      <div className="flex items-center gap-3">
        {player && (
          <span className="text-right">
            <span className="label text-[10px]" style={{ color: "var(--color-bulb)" }}>
              {rankName(player.badgeRank)}
            </span>
            <span className="ml-2 text-xs text-[color:var(--color-carbon)]">{player.xp} pts</span>
          </span>
        )}
        {!owns && (
          <Link href="/paywall" className="btn px-2 py-1 text-xs">
            Upgrade
          </Link>
        )}
        {player && !player.isAnonymous ? (
          <form action={signOutAction}>
            <button className="label text-[color:var(--color-carbon)]">Sign out</button>
          </form>
        ) : (
          <form action={signInGoogle}>
            <button className="btn px-3 py-1 text-xs">
              Sign in
            </button>
          </form>
        )}
      </div>
      </div>
    </nav>
  );
}
