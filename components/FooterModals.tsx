"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import ContactForm from "./ContactForm";
import TermsContent from "./TermsContent";

type Which = "contact" | "terms";

// Footer "Terms" and "Contact" render as plain text links (matching the other
// footer links, not buttons) and open a popup rather than navigating away. The
// popup is portaled to <body> so it always covers the full viewport, regardless
// of the footer's fixed positioning or stacking context.
export default function FooterModals() {
  const [open, setOpen] = useState<Which | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    // Lock background scroll while the popup is open.
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen("terms")}
        className="label text-[color:var(--color-paper)] hover:underline"
      >
        Terms
      </button>
      <button
        type="button"
        onClick={() => setOpen("contact")}
        className="label text-[color:var(--color-paper)] hover:underline"
      >
        Contact
      </button>

      {open &&
        mounted &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-end justify-center bg-[color:var(--color-night)]/85 p-0 sm:items-center sm:p-4"
            onClick={() => setOpen(null)}
            role="dialog"
            aria-modal="true"
          >
            <div
              className="paper max-h-[88vh] w-full max-w-lg overflow-y-auto rounded-t-lg p-5 sm:rounded-sm"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-3 flex justify-end">
                <button
                  type="button"
                  onClick={() => setOpen(null)}
                  className="label text-[color:var(--color-carbon)] hover:underline"
                  aria-label="Close"
                >
                  Close
                </button>
              </div>
              {open === "contact" ? <ContactForm /> : <TermsContent />}
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
