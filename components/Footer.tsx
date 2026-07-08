import Link from "next/link";
import FooterModals from "./FooterModals";

// Slim footer bar pinned to the bottom of the viewport: wordmark at the left,
// links pushed to the right. Solid background so page content scrolls cleanly
// underneath. Pages that render it add bottom padding so nothing hides behind
// the bar. Sits below modals (z-50) so popups still cover it. NOTE: no
// backdrop-filter/transform here — those would make the footer a containing
// block for the popup's `position: fixed`, anchoring it to the bar not the page.
export default function Footer() {
  return (
    <footer className="fixed inset-x-0 bottom-0 z-40 border-t border-[color:var(--color-carbon)]/40 bg-[color:var(--color-night)]">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-x-4 px-4 py-3">
        <Link href="/" className="stamp-title text-lg">
          CRACKED
        </Link>
        <nav className="flex flex-wrap items-center justify-end gap-x-5 gap-y-1">
          <Link href="/precinct" className="label text-[color:var(--color-paper)]">
            Cases
          </Link>
          <Link href="/leaderboard" className="label text-[color:var(--color-paper)]">
            Leaderboard
          </Link>
          <FooterModals />
        </nav>
      </div>
    </footer>
  );
}
