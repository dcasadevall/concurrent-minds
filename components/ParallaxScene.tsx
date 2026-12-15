"use client";

import { useCallback, useRef, useState } from "react";

/**
 * Depth map, original, and the result you can move.
 *
 * Shown side by side because the argument is the relationship between them:
 * the depth map is what the machine inferred, the original is what it was
 * given, and the third panel is what those two make possible. A rendered video
 * would show only the third.
 *
 * The camera is the pointer. Nothing is generated here — the layers were cut
 * once, offline, and the browser composites them — so a visitor can move it as
 * long as they like at no cost, and the effect is more convincing for being
 * theirs rather than a recording.
 */

export type Scene = {
  name: string;
  caption: string;
  /** Background with the subject inpainted out. */
  plate: string;
  /** Cut-outs with alpha, far to near. */
  layers: string[];
  /** How far each layer travels relative to the nearest, 0..1. */
  travel: number[];
  original: string;
  depth: string;
};

type Props = {
  scene: Scene;
  labels: { depth: string; original: string; result: string; hint: string };
  /** Pixels the nearest layer travels at the pointer's extreme. */
  amplitude?: number;
};

export function ParallaxScene({ scene, labels, amplitude = 26 }: Props) {
  const frame = useRef<HTMLDivElement | null>(null);
  // -1..1 on each axis, from the pointer's position within the frame.
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [active, setActive] = useState(false);

  const track = useCallback((clientX: number, clientY: number) => {
    const box = frame.current?.getBoundingClientRect();
    if (!box) return;
    setOffset({
      x: ((clientX - box.left) / box.width) * 2 - 1,
      y: ((clientY - box.top) / box.height) * 2 - 1,
    });
  }, []);

  /**
   * The plate moves too, opposite to the layers and much less.
   *
   * Holding the background perfectly still reads as the foreground sliding
   * over a photograph. A little counter-motion is what makes it a camera.
   */
  const shift = (factor: number) => ({
    transform: `translate3d(${(-offset.x * amplitude * factor).toFixed(2)}px, ${(
      -offset.y *
      amplitude *
      factor *
      0.4
    ).toFixed(2)}px, 0)`,
  });

  return (
    <figure className="mt-8">
      <div className="grid gap-3 sm:grid-cols-3">
        <Panel label={labels.depth}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={scene.depth} alt="" className="h-full w-full object-cover" loading="lazy" />
        </Panel>

        <Panel label={labels.original}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={scene.original} alt="" className="h-full w-full object-cover" loading="lazy" />
        </Panel>

        <Panel label={labels.result} accent>
          <div
            ref={frame}
            className="relative h-full w-full cursor-crosshair overflow-hidden"
            onPointerMove={(e) => {
              setActive(true);
              track(e.clientX, e.clientY);
            }}
            onPointerLeave={() => {
              setActive(false);
              setOffset({ x: 0, y: 0 });
            }}
          >
            {/* Every layer is scaled past the frame, so travelling never
                exposes an edge. */}
            <img
              /* eslint-disable-next-line @next/next/no-img-element */
              src={scene.plate}
              alt=""
              className="absolute inset-0 h-full w-full scale-110 object-cover transition-transform duration-300 ease-out will-change-transform"
              style={shift(-0.25)}
              loading="lazy"
            />
            {scene.layers.map((layer, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={layer}
                src={layer}
                alt=""
                className="absolute inset-0 h-full w-full scale-110 object-cover transition-transform duration-300 ease-out will-change-transform"
                style={shift(scene.travel[i] ?? 0)}
                loading="lazy"
              />
            ))}

            <span
              className={`pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-2.5 text-center font-mono text-[10.5px] text-white/90 transition-opacity duration-300 ${
                active ? "opacity-0" : "opacity-100"
              }`}
            >
              {labels.hint}
            </span>
          </div>
        </Panel>
      </div>

      <figcaption className="mt-2.5 text-[12.5px] leading-relaxed text-fg-muted">
        {scene.caption}
      </figcaption>
    </figure>
  );
}

function Panel({
  label,
  accent,
  children,
}: {
  label: string;
  accent?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="mb-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-fg-faint">
        {label}
      </p>
      <div
        className={`relative aspect-[4/3] overflow-hidden rounded-lg border bg-bg ${
          accent ? "border-accent/40" : "border-line"
        }`}
      >
        {children}
      </div>
    </div>
  );
}
