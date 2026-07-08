import Link from "next/link";
import FooterModals from "./FooterModals";

// Slim footer bar pinned to the bottom of the viewport so it stays visible on
// every page. Kept deliberately short; pages that render it reserve matching
// bottom padding (`pb-16`) so their last content clears the bar instead of
// hiding behind it. Solid background so scrolling content passes cleanly
// underneath. NOTE: no backdrop-filter/transform here — those would make the
// footer a containing block for any `position: fixed` popup, anchoring it to
// the bar rather than the page.
export default function Footer() {
  return (
    <footer className="fixed inset-x-0 bottom-0 z-40 border-t border-[color:var(--color-carbon)]/40 bg-[color:var(--color-night)]">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-x-4 px-4 py-2.5">
        <Link href="/" className="stamp-title text-base">
          CRACKED
        </Link>
        <nav className="flex items-center justify-end gap-x-5">
          <FooterModals />
        </nav>
      </div>
    </footer>
  );
}
