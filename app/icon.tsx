import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

/**
 * Browser-tab icon, rendered at build time.
 *
 * Drawn as inline SVG rather than imported from BrandGlyph: this runs in the
 * edge/OG renderer, which supports only a subset of SVG and no component
 * imports with props of that shape. The geometry is kept identical to
 * components/BrandGlyph.tsx by hand — change both together.
 */
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          background: "#2f5fd8",
          borderRadius: "50%",
        }}
      >
        <svg width="32" height="32" viewBox="0 0 32 32">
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
