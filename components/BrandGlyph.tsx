/**
 * The Concurrent Minds mark: two dots, each leading its own trail, offset from
 * one another — two concurrent streams on different ticks.
 *
 * One definition, used by the header, the favicon and the Apple touch icon, so
 * the three can never drift apart. Drawn on a 32x32 grid with weights chosen to
 * survive a 16px browser tab: the earlier fine-stroke mark smeared into a blob
 * at that size.
 */
export function BrandGlyph({
  withBackground = false,
  className = "",
}: {
  withBackground?: boolean;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      role="img"
      aria-label="Concurrent Minds"
    >
      {withBackground ? <circle cx="16" cy="16" r="16" fill="#2f5fd8" /> : null}
      <GlyphPaths stroke={withBackground ? "#fff" : "currentColor"} />
    </svg>
  );
}

/** The marks themselves, so the icon routes can reuse them at any size. */
export function GlyphPaths({ stroke }: { stroke: string }) {
  return (
    <>
      <path
        d="M6 11h9"
        stroke={stroke}
        strokeWidth="2.6"
        strokeLinecap="round"
        opacity="0.42"
      />
      <path
        d="M17 21h9"
        stroke={stroke}
        strokeWidth="2.6"
        strokeLinecap="round"
        opacity="0.42"
      />
      <circle cx="19" cy="11" r="4" fill={stroke} />
      <circle cx="13" cy="21" r="4" fill={stroke} />
    </>
  );
}
