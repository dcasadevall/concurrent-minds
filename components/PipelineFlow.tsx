import type { Lang } from "@/lib/i18n";

/**
 * The generation pipeline, animated.
 *
 * The static `pipeline` diagram in Diagram.tsx says what the phases are. This
 * one says what the run *does*: four phases in sequence, and inside the asset
 * phase a lane per segment, each with its image and voice in flight at the
 * same time. That overlap is the whole design, and a still frame cannot show
 * it — a reader looking at four boxes in a row reasonably assumes four steps
 * one after another.
 *
 * Pure SVG + CSS, no JavaScript and no library: it is a diagram, it has to be
 * crisp at any width, and it has to inherit the page theme rather than bake in
 * colours. Everything below uses the same tokens as the other diagrams.
 *
 * The timings are illustrative, not a recording. The repository's own README
 * carries the measured numbers; this is here to show the *shape* of the run.
 */

type Props = {
  lang: Lang;
  /**
   * Which system this is drawing.
   *
   * "platform" is the production design — a factual gate in the content phase
   * and an SSE stream to the client. "demo" is the public endpoint, which has
   * neither: it returns one response when the video is done. Labelling the
   * demo with the platform's parts would be describing something the reader
   * cannot see, which is worse than drawing nothing.
   */
  variant?: "platform" | "demo";
};

const L = (en: string, es: string) => ({ en, es });

/** One full cycle. Long enough to read, short enough to loop without annoying. */
const CYCLE = 7.2;

const boxCls = "fill-[var(--surface)] stroke-[var(--line-strong)]";
const textCls = "fill-[var(--fg)] text-[9px] [font-family:var(--font-sans)]";
const subCls = "fill-[var(--fg-muted)] text-[8px] [font-family:var(--font-sans)]";
const monoCls = "fill-[var(--fg-muted)] text-[7.5px] [font-family:var(--font-mono)]";

/** Phase blocks, with the fraction of the cycle each is active. */
const phases = (variant: "platform" | "demo") => [
  { x: 14, w: 96, from: 0.02, to: 0.2, title: L("1. Structure", "1. Estructura"), sub: L("outline", "esquema") },
  {
    x: 124, w: 96, from: 0.2, to: 0.4,
    title: L("2. Content", "2. Contenido"),
    sub: variant === "demo" ? L("script", "guion") : L("script · gate", "guion · puerta"),
  },
  { x: 234, w: 150, from: 0.4, to: 0.86, title: L("3. Assets", "3. Activos"), sub: L("image ∥ voice", "imagen ∥ voz") },
  { x: 398, w: 96, from: 0.62, to: 0.94, title: L("4. Render", "4. Render"), sub: L("per segment", "por segmento") },
];

/**
 * The three segment lanes.
 *
 * Only two run at once: the pool is bounded, and a diagram that showed every
 * segment starting together would be advertising the exact unbounded fan-out
 * the pool exists to prevent. Segment 3 therefore waits for a free slot, which
 * is the honest picture and also the more interesting one.
 */
const lanes = (variant: "platform" | "demo") => [
  { y: 92, label: "1", start: 0.40, reused: false },
  { y: 112, label: "2", start: 0.46, reused: false },
  // The platform reuses artefacts by content hash; the public demo generates
  // every segment every time. Drawing a cache hit the demo does not perform
  // would be claiming a feature the reader cannot observe.
  { y: 132, label: "3", start: 0.64, reused: variant === "platform" },
];

/** A keyframed fade between two states, offset to its slot in the cycle. */
function pulse(from: number, to: number) {
  const begin = (from * CYCLE).toFixed(2);
  const dur = ((to - from) * CYCLE).toFixed(2);
  return { begin: `${begin}s`, dur: `${dur}s` };
}

export function PipelineFlow({ lang, variant = "platform" }: Props) {
  const PHASES = phases(variant);
  const LANES = lanes(variant);
  return (
    <figure className="mt-8">
      <div className="overflow-x-auto rounded-xl border border-line bg-bg-elevated p-5 sm:p-6">
        <svg
          viewBox="0 0 640 168"
          role="img"
          className="w-full min-w-[560px] motion-reduce:[&_animate]:hidden motion-reduce:[&_animateTransform]:hidden"
        >
          <title>
            {L(
              "A run moving through four phases: outline, then a script per segment, then image and voice generated in parallel for each segment under a bounded pool, then render. Segment 3 is served from the artefact store instead of being regenerated.",
              "Una ejecución recorriendo cuatro fases: esquema, después un guion por segmento, después imagen y voz generadas en paralelo para cada segmento bajo un pool acotado, y finalmente render. El segmento 3 se sirve del almacén de artefactos en vez de regenerarse.",
            )[lang]}
          </title>

          <defs>
            <marker id="flow-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
              <path d="M0,0 L7,3.5 L0,7 z" fill="var(--line-strong)" />
            </marker>
          </defs>

          {/* --- phase row ------------------------------------------------ */}
          {PHASES.map((p) => (
            <g key={p.title.en}>
              <rect x={p.x} y={14} width={p.w} height={42} rx={7} className={boxCls} strokeWidth="1">
                {/* Active phases fill with the accent, then settle back. */}
                <animate
                  attributeName="fill"
                  values="var(--surface);var(--accent-soft);var(--accent-soft);var(--surface)"
                  keyTimes="0;0.12;0.88;1"
                  repeatCount="indefinite"
                  {...pulse(p.from, p.to)}
                />
                <animate
                  attributeName="stroke"
                  values="var(--line-strong);var(--accent);var(--accent);var(--line-strong)"
                  keyTimes="0;0.12;0.88;1"
                  repeatCount="indefinite"
                  {...pulse(p.from, p.to)}
                />
              </rect>
              <text x={p.x + p.w / 2} y={33} textAnchor="middle" className={textCls} fontWeight="700">
                {p.title[lang]}
              </text>
              <text x={p.x + p.w / 2} y={47} textAnchor="middle" className={subCls}>
                {p.sub[lang]}
              </text>
            </g>
          ))}

          {/* Arrows between phases. */}
          {[
            [110, 124],
            [220, 234],
            [384, 398],
          ].map(([x1, x2]) => (
            <path
              key={x1}
              d={`M${x1},35 L${x2! - 2},35`}
              stroke="var(--line-strong)"
              strokeWidth="1"
              fill="none"
              markerEnd="url(#flow-arrow)"
            />
          ))}

          {/* --- the bounded pool ------------------------------------------ */}
          <text x={234} y={76} className={monoCls}>
            {L("pool: 2 slots", "pool: 2 ranuras")[lang]}
          </text>

          {/* --- per-segment lanes ------------------------------------------ */}
          {LANES.map((lane) => {
            const span = lane.reused ? 0.1 : 0.26;
            const end = lane.start + span;
            return (
              <g key={lane.label}>
                <text x={224} y={lane.y + 11} textAnchor="end" className={monoCls}>
                  {L(`seg ${lane.label}`, `seg ${lane.label}`)[lang]}
                </text>

                {/* image and voice: side by side, because they run together */}
                {[
                  { x: 234, w: 72, label: L("image", "imagen") },
                  { x: 312, w: 72, label: L("voice", "voz") },
                ].map((cell) => (
                  <g key={cell.label.en}>
                    <rect
                      x={cell.x}
                      y={lane.y}
                      width={cell.w}
                      height={15}
                      rx={4}
                      className={boxCls}
                      strokeWidth="0.8"
                      strokeDasharray={lane.reused ? "3 2" : undefined}
                      opacity={lane.reused ? 0.75 : 1}
                    >
                      <animate
                        attributeName="fill"
                        values="var(--surface);var(--accent-soft);var(--accent-soft)"
                        keyTimes="0;0.25;1"
                        repeatCount="indefinite"
                        {...pulse(lane.start, end)}
                      />
                      <animate
                        attributeName="stroke"
                        values="var(--line-strong);var(--accent);var(--accent)"
                        keyTimes="0;0.25;1"
                        repeatCount="indefinite"
                        {...pulse(lane.start, end)}
                      />
                    </rect>
                    <text
                      x={cell.x + cell.w / 2}
                      y={lane.y + 11}
                      textAnchor="middle"
                      className={monoCls}
                    >
                      {cell.label[lang]}
                    </text>
                  </g>
                ))}

                {/* the clip, once both assets have landed */}
                <rect
                  x={398}
                  y={lane.y}
                  width={96}
                  height={15}
                  rx={4}
                  className={boxCls}
                  strokeWidth="0.8"
                  strokeDasharray={lane.reused ? "3 2" : undefined}
                  opacity={lane.reused ? 0.75 : 1}
                >
                  <animate
                    attributeName="fill"
                    values="var(--surface);var(--accent-soft);var(--accent-soft)"
                    keyTimes="0;0.3;1"
                    repeatCount="indefinite"
                    {...pulse(end - 0.04, end + 0.08)}
                  />
                </rect>
                <text x={446} y={lane.y + 11} textAnchor="middle" className={monoCls}>
                  {lane.reused ? L("reused · hash hit", "reutilizado · hash")[lang] : L("clip", "clip")[lang]}
                </text>

                {/* every finished segment leaves on the one stream */}
                <path
                  d={`M494,${lane.y + 7.5} L560,${lane.y + 7.5} L560,96`}
                  stroke="var(--line-strong)"
                  strokeWidth="0.8"
                  fill="none"
                  strokeDasharray="2 2"
                />
              </g>
            );
          })}

          {/* --- the stream ------------------------------------------------- */}
          <rect x={516} y={14} width={110} height={70} rx={7} className={boxCls} strokeWidth="1" />
          <text x={571} y={34} textAnchor="middle" className={textCls} fontWeight="700">
            {variant === "demo"
              ? L("One video", "Un vídeo")[lang]
              : L("One SSE stream", "Un flujo SSE")[lang]}
          </text>
          <text x={571} y={48} textAnchor="middle" className={subCls}>
            {variant === "demo"
              ? L("segments joined", "segmentos unidos")[lang]
              : L("partial results", "resultados parciales")[lang]}
          </text>
          <text x={571} y={66} textAnchor="middle" className={monoCls}>
            {variant === "demo" ? "mp4" : "segment.rendered"}
          </text>

          {/* A pulse travelling up the stream each time a segment lands. */}
          {LANES.map((lane) => {
            const span = lane.reused ? 0.1 : 0.26;
            return (
              <circle key={lane.label} r="2.5" fill="var(--accent)" opacity="0">
                <animate
                  attributeName="opacity"
                  values="0;1;1;0"
                  keyTimes="0;0.1;0.7;1"
                  dur="0.9s"
                  begin={`${((lane.start + span) * CYCLE).toFixed(2)}s`}
                  repeatCount="indefinite"
                />
                <animateMotion
                  path={`M494,${lane.y + 7.5} L560,${lane.y + 7.5} L560,88`}
                  dur="0.9s"
                  begin={`${((lane.start + span) * CYCLE).toFixed(2)}s`}
                  repeatCount="indefinite"
                />
              </circle>
            );
          })}
        </svg>
      </div>
      <figcaption className="mt-2 text-[12.5px] text-fg-muted">
        {(variant === "demo"
          ? L(
              "Two segments generate at once because the pool holds two slots; the third waits for one to free. Within a segment the image and the voice run together — neither depends on the other, and the image is the slow one.",
              "Dos segmentos se generan a la vez porque el pool tiene dos ranuras; el tercero espera a que se libere una. Dentro de cada segmento la imagen y la voz van juntas: ninguna depende de la otra y la imagen es la lenta.",
            )
          : L(
              "Two segments generate at once because the pool holds two slots; the third waits for one to free. Segment 3's artefacts are already in the store, so it is served by hash instead of being generated again.",
              "Dos segmentos se generan a la vez porque el pool tiene dos ranuras; el tercero espera a que se libere una. Los artefactos del segmento 3 ya están en el almacén, así que se sirve por hash en vez de generarse otra vez.",
            ))[lang]}
      </figcaption>
    </figure>
  );
}
