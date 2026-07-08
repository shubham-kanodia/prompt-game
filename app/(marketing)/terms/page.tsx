import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import TermsContent from "@/components/TermsContent";

export const metadata: Metadata = {
  title: "Terms and Conditions · CRACKED",
  description:
    "The terms of use for CRACKED, covering the game, the one-time $9.99 unlock, daily limits, acceptable use, and AI-generated content.",
  alternates: { canonical: "/terms" },
};

export default function Terms() {
  return (
    <>
      <main className="mx-auto w-full max-w-2xl px-4 pt-10 pb-24">
        <Link href="/" className="stamp-title text-xl">
          CRACKED
        </Link>
        <div className="mt-6">
          <TermsContent />
        </div>
      </main>
      <Footer />
    </>
  );
}
