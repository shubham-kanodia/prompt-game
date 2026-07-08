import { ImageResponse } from "next/og";
import { getReport } from "@/lib/game/report";

export const runtime = "nodejs";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Social report-card image (DOCS §8.4), rendered in the 1-bit monochrome palette.
export default async function OG({ params }: { params: { runId: string } }) {
  const r = await getReport(params.runId).catch(() => null);

  const paper = "#000000";
  const ink = "#FFFFFF";
  const stamp = "#FFFFFF";
  const carbon = "#FFFFFF";
  const night = "#000000";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: night,
          padding: 48,
          fontFamily: "'Courier New', monospace",
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            background: paper,
            color: ink,
            border: `2px solid ${carbon}`,
            padding: 48,
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ fontSize: 28, letterSpacing: 4, color: carbon, textTransform: "uppercase" }}>
                Case Report
              </div>
              <div style={{ fontSize: 72, color: stamp, marginTop: 8 }}>
                {r?.title ?? "CRACKED"}
              </div>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 140,
                height: 140,
                border: `8px solid ${stamp}`,
                color: stamp,
                fontSize: 84,
              }}
            >
              {r?.grade ?? "-"}
            </div>
          </div>

          <div style={{ display: "flex", gap: 32, fontSize: 40 }}>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: 22, color: carbon, textTransform: "uppercase", letterSpacing: 2 }}>Status</span>
              <span>{r?.status === "closed" ? "Closed" : r?.status ?? "-"}</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: 22, color: carbon, textTransform: "uppercase", letterSpacing: 2 }}>Questions</span>
              <span>{r ? `${r.tapeUsed}/${r.tapeBudget}` : "-"}</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: 22, color: carbon, textTransform: "uppercase", letterSpacing: 2 }}>Score</span>
              <span>{r?.score ?? "-"}</span>
            </div>
          </div>

          <div style={{ display: "flex", fontSize: 26, color: carbon, letterSpacing: 6, textTransform: "uppercase" }}>
            CRACKED · every suspect is an AI. make it talk.
          </div>
        </div>
      </div>
    ),
    size,
  );
}
