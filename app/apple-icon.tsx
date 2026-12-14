import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/**
 * Apple touch icon. Full-bleed square: iOS applies its own rounding, so a
 * pre-rounded icon would be clipped twice.
 */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          background: "#2f5fd8",
        }}
      >
        <svg width="116" height="116" viewBox="0 0 32 32">
          <path d="M6 11h9" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" opacity="0.42" />
          <path d="M17 21h9" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" opacity="0.42" />
          <circle cx="19" cy="11" r="4" fill="#fff" />
          <circle cx="13" cy="21" r="4" fill="#fff" />
        </svg>
      </div>
    ),
    size,
  );
}
