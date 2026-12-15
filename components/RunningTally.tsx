/**
 * What the demo has made, and what it cost.
 *
 * The page claims "a video in seconds, for pennies". An adjective invites the
 * reader to take it on trust; four numbers let them check it. The cost is the
 * one that does the work — it is the figure most people assume must be larger
 * than it is, and the whole argument for running this pipeline at all.
 *
 * The number is deliberately labelled as an estimate. Neither Replicate nor
 * Lemonfox returns a dollar figure, and neither exposes a billing endpoint, so
 * this is counted units priced at published rates rather than a reconciled
 * invoice. Saying "estimated" costs one word and is the difference between a
 * number a reader can trust and one they would be right to doubt.
 */

type Totals = {
  videos: number;
  segments: number;
  seconds: number;
  images: number;
  estimatedUsd: number;
  pricedVideos: number;
  ratesAsOf: string;
};

type Props = {
  totals: Totals;
  labels: {
    videos: string;
    segments: string;
    images: string;
    spent: string;
    note: string;
  };
};

/**
 * Money, at the scale this actually runs at.
 *
 * Two decimals would round nearly everything here to $0.00 or $0.01, which
 * reads as a placeholder rather than a measurement. Below a dollar the figure
 * is shown in cents, where the precision is legible and the smallness is the
 * point.
 */
function money(usd: number): string {
  if (usd >= 1) return `$${usd.toFixed(2)}`;
  return `${(usd * 100).toFixed(1)}¢`;
}

export function RunningTally({ totals, labels }: Props) {
  const cells: { value: string; label: string }[] = [
    { value: String(totals.videos), label: labels.videos },
    { value: String(totals.segments), label: labels.segments },
    { value: String(totals.images), label: labels.images },
    { value: money(totals.estimatedUsd), label: labels.spent },
  ];

  return (
    <section className="mt-8">
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-4">
        {cells.map((cell, i) => (
          <div key={cell.label} className="bg-bg px-4 py-4">
            <dd
              className={`font-mono text-[22px] font-semibold tabular-nums tracking-tight sm:text-[26px] ${
                // The cost is the number the page is arguing about.
                i === cells.length - 1 ? "text-accent" : "text-fg"
              }`}
            >
              {cell.value}
            </dd>
            <dt className="mt-1 font-mono text-[10.5px] uppercase tracking-[0.14em] text-fg-faint">
              {cell.label}
            </dt>
          </div>
        ))}
      </dl>
      <p className="mt-2 text-[12.5px] leading-relaxed text-fg-faint">{labels.note}</p>
    </section>
  );
}
