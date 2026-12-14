import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Concurrent Minds — real-time systems and AI generation pipelines";

/**
 * Link-preview card. Shares the mark and palette with the site so a pasted
 * link looks like the page it opens.
 */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          background: "#0c0d10",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="56" height="56" viewBox="0 0 32 32">
            <circle cx="16" cy="16" r="16" fill="#2f5fd8" />
            <path d="M6 11h9" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" opacity="0.42" />
            <path d="M17 21h9" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" opacity="0.42" />
            <circle cx="19" cy="11" r="4" fill="#fff" />
            <circle cx="13" cy="21" r="4" fill="#fff" />
          </svg>
          <div style={{ color: "#eceef2", fontSize: 30, fontWeight: 600 }}>
            Concurrent Minds
          </div>
        </div>

        <div
          style={{
            display: "flex",
            color: "#eceef2",
            flexDirection: "column",
            fontSize: 64,
            fontWeight: 600,
            lineHeight: 1.1,
            letterSpacing: "-0.025em",
            maxWidth: 1000,
          }}
        >
          {/* Explicit lines: the OG renderer's wrapping broke "AI generation"
              across lines, which read badly in a link preview. */}
          <div style={{ display: "flex" }}>Real-time systems and</div>
          <div style={{ display: "flex" }}>AI generation pipelines.</div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 14,
            color: "#9ba2b0",
            fontSize: 25,
          }}
        >
          <span>replication</span>
          <span style={{ color: "#3a3e48" }}>·</span>
          <span>tick sync</span>
          <span style={{ color: "#3a3e48" }}>·</span>
          <span>low latency</span>
          <span style={{ color: "#3a3e48" }}>·</span>
          <span>factual verification</span>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ color: "#9ba2b0", fontSize: 26 }}>
            Daniel Casadevall Pino · Barcelona
          </div>
          <div style={{ color: "#7e9cf5", fontSize: 26 }}>concurrent-minds.dev</div>
        </div>
      </div>
    ),
    size,
  );
}
