import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "CRACKED. Every suspect is an AI. Make it talk.";

// Site-wide social card, 1-bit monochrome to match the game.
export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#000000",
          padding: 48,
          fontFamily: "'Courier New', monospace",
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            background: "#000000",
            color: "#FFFFFF",
            border: "2px solid #FFFFFF",
            padding: 56,
          }}
        >
          <div style={{ fontSize: 28, letterSpacing: 6, textTransform: "uppercase" }}>
            City Police Department · 1949
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 140, letterSpacing: 4 }}>CRACKED</div>
            <div style={{ fontSize: 40, marginTop: 8 }}>
              Every suspect is an AI that lies. Make it talk.
            </div>
          </div>
          <div style={{ fontSize: 26, letterSpacing: 4, textTransform: "uppercase", color: "#FFFFFF" }}>
            Ask sharp questions · catch the lie · name the killer
          </div>
        </div>
      </div>
    ),
    size,
  );
}
