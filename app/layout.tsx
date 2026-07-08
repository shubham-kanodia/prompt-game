import type { Metadata } from "next";
import { Special_Elite, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

// Monochrome retro theme: a sharp monospace carries body, dialogue and labels;
// a hard-edged typewriter face carries headers. No serif/sans in a 1-bit UI.
const specialElite = Special_Elite({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-special-elite",
  display: "swap",
});
const plexMono = IBM_Plex_Mono({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-plex-mono",
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://cracked.breaktheprompt.xyz";
const TITLE = "CRACKED · every suspect is an AI. Make it talk.";
const DESCRIPTION =
  "A 1949 detective mystery where every suspect is an AI that lies. Ask smart questions, catch them out, and name the killer. Play free in your browser, no sign up needed.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s · CRACKED",
  },
  description: DESCRIPTION,
  applicationName: "CRACKED",
  keywords: [
    "CRACKED",
    "AI detective game",
    "interrogation game",
    "AI suspects",
    "noir mystery game",
    "prompt game",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "CRACKED",
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover" as const,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${specialElite.variable} ${plexMono.variable}`}
    >
      <body>
        <div className="film-grain" aria-hidden />
        {children}
      </body>
    </html>
  );
}
