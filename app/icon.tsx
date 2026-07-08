import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

// Favicon: a white "C" on black, matching the 1-bit theme.
export default function Icon() {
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
          fontSize: 24,
          fontWeight: 700,
          fontFamily: "'Courier New', monospace",
        }}
      >
        C
      </div>
    ),
    size,
  );
}
