import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Apple touch icon: the CRACKED "C" in the 1-bit palette.
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#000000",
          color: "#FFFFFF",
          fontSize: 132,
          fontWeight: 700,
          fontFamily: "'Courier New', monospace",
          border: "6px solid #FFFFFF",
        }}
      >
        C
      </div>
    ),
    size,
  );
}
