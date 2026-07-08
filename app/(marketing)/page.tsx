import Link from "next/link";
import TypedTitle from "@/components/TypedTitle";
import Footer from "@/components/Footer";

// Landing page: a noir hero photograph pushed to high-contrast black and white
// (grayscale + contrast + a halftone print overlay) so it reads as 1-bit, with
// the pitch sitting over the dark left side of the frame.
export default function Landing() {
  return (
    <>
    <main className="relative min-h-screen overflow-hidden">
      {/* Atmospheric hero: the detective under the lamp, screen-printed. */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-right bg-no-repeat"
          style={{
            backgroundImage: "url('/img/hero/interrogation.jpg')",
            filter: "grayscale(1) contrast(1.35) brightness(0.82)",
          }}
        />
        {/* halftone print texture over the photo */}
        <div
          className="absolute inset-0 opacity-30"
          style={{ backgroundImage: "url('/img/bg/halftone.png')", backgroundSize: "220px", mixBlendMode: "overlay" }}
        />
        {/* venetian light shafts, very faint */}
        <div
          className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "url('/img/bg/blinds.png')", backgroundSize: "cover" }}
        />
        {/* scrim: solid black on the left for text, clearing toward the figure */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />
      </div>

      {/* Content */}
      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-4 py-16 pb-24">
        <div className="flex max-w-xl flex-col items-start text-left">
          <TypedTitle text="CRACKED" className="text-6xl md:text-7xl" />
          <p className="mt-4 max-w-md text-lg">
            Every suspect is an AI that is hiding something.{" "}
            <span className="wire">Make it talk.</span>
          </p>
          <p className="mt-2 max-w-md text-sm text-[color:var(--color-carbon)]">
            You are a detective. Ask sharp questions, catch the suspect in a lie, and name the
            killer. No sign up needed to start.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/precinct" className="btn btn--solid px-5 py-2 text-sm">
              Start interrogating
            </Link>
            <Link href="/precinct" className="btn px-4 py-2 text-sm">
              See all cases
            </Link>
          </div>

          {/* Three plain steps so anyone gets it in five seconds. */}
          <div className="mt-8 grid w-full gap-3 sm:grid-cols-3">
            <HowStep n="1" title="Ask" body="Type questions. Suspects lie to protect themselves." />
            <HowStep n="2" title="Break" body="Sharp questions rattle them. A rattled suspect slips." />
            <HowStep n="3" title="Name" body="Know who and why, then close the case." />
          </div>
        </div>
      </div>
    </main>
    <Footer />
    </>
  );
}

function HowStep({ n, title, body }: { n: string; title: string; body: string }) {
  return (
    <div className="paper paper--folder p-3 text-left">
      <div className="flex items-center gap-2">
        <span className="flex h-6 w-6 items-center justify-center border border-white font-[family-name:var(--font-special-elite)] text-sm text-white">
          {n}
        </span>
        <span className="font-semibold">{title}</span>
      </div>
      <p className="mt-1 text-xs text-[color:var(--color-carbon)]">{body}</p>
    </div>
  );
}
