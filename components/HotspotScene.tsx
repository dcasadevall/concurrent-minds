"use client";

import { useState } from "react";
import type { HotspotScene } from "@/content/hotspots";
import type { Lang } from "@/lib/i18n";

/**
 * A generated scene you can touch.
 *
 * The whole illusion is three stacked images. The base scene sits underneath;
 * each object's glow layer — the same picture with only that object repainted —
 * is layered on top at zero opacity and faded in when the object is active.
 * Because the layers are pixel-aligned, the object appears to light up in
 * place; nothing moves, nothing is drawn on top of it.
 *
 * The clickable regions are the tight boxes around the masks the segmenter
 * returned, expressed as percentages so they track the image at any size.
 */
export function HotspotSceneView({
  scene,
  lang,
}: {
  scene: HotspotScene;
  lang: Lang;
}) {
  const [hovered, setHovered] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);

  // Hover previews, click commits. A selected object stays lit while its
  // explainer is open, so the reader can look between the two.
  const active = hovered ?? selected;
  const openRegion = scene.regions.find((r) => r.id === selected) ?? null;

  const pct = (value: number, total: number) => `${(value / total) * 100}%`;

  return (
    <div>
      <div className="relative overflow-hidden rounded-xl border border-line bg-bg">
        {/* The intrinsic-size img sets the height; the stacked layers are
            absolutely positioned against it. Using aspect-ratio on an empty
            box instead looked right in Chrome and stretched in Safari: these
            panels are grid items, grid items stretch to the tallest row, and
            Safari resolves aspect-ratio against that imposed height rather
            than from the width. Letting a real image define the box removes
            the ambiguity entirely. */}
        <div className="relative w-full">
          {/* eslint-disable-next-line @next/next/no-img-element -- plain img:
              the glow layers must stack pixel-aligned with the base, and
              next/image's wrapper makes that fight the layout for no gain. */}
          <img
            src={scene.image}
            alt={scene.passage[lang]}
            width={scene.imageWidth}
            height={scene.imageHeight}
            className="block h-auto w-full"
          />

          {scene.regions.map((region) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={region.id}
              src={region.glow}
              alt=""
              aria-hidden="true"
              // Full opacity. The layer is already the finished image — the
              // object lifted, everything else dimmed — so it replaces the
              // base rather than tinting it. Blending at partial opacity
              // (which made sense when this layer was generated and needed
              // softening) averages the lit object with the unlit one beneath
              // and washes it out to a pale ghost. Chrome disguised that;
              // Safari did not.
              className={`absolute inset-0 h-full w-full transition-opacity duration-300 ${
                active === region.id ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}

          {scene.regions.map((region) => {
            const isActive = active === region.id;
            return (
              <button
                key={region.id}
                type="button"
                onMouseEnter={() => setHovered(region.id)}
                onMouseLeave={() => setHovered(null)}
                onFocus={() => setHovered(region.id)}
                onBlur={() => setHovered(null)}
                onClick={() =>
                  setSelected((current) => (current === region.id ? null : region.id))
                }
                aria-label={region.target[lang]}
                aria-pressed={selected === region.id}
                className={`absolute rounded-lg border-2 transition-all duration-200 ${
                  isActive
                    ? "border-accent bg-accent/5"
                    : "border-transparent hover:border-accent/40"
                }`}
                style={{
                  left: pct(region.bounds.x, scene.imageWidth),
                  top: pct(region.bounds.y, scene.imageHeight),
                  width: pct(region.bounds.width, scene.imageWidth),
                  height: pct(region.bounds.height, scene.imageHeight),
                }}
              >
                <span
                  className={`absolute -top-2 left-1/2 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-md bg-accent px-2 py-1 font-mono text-[11px] text-accent-fg transition-opacity ${
                    isActive ? "opacity-100" : "opacity-0"
                  }`}
                >
                  {region.target[lang]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* The explainer sits below rather than over the picture: an overlay
          would cover the thing the reader just asked about. */}
      <div className="mt-3 min-h-[92px] rounded-xl border border-line bg-bg-elevated p-4">
        {openRegion ? (
          <>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-accent">
                {openRegion.target[lang]}
              </span>
              <span className="font-mono text-[10.5px] text-fg-faint">
                {lang === "es" ? "detección" : "detection"}{" "}
                {openRegion.detectionScore.toFixed(2)} ·{" "}
                {(openRegion.coverage * 100).toFixed(1)}%{" "}
                {lang === "es" ? "del encuadre" : "of frame"}
              </span>
            </div>
            <p className="mt-2 text-[14.5px] leading-relaxed text-fg-muted">
              {openRegion.explainer[lang]}
            </p>
          </>
        ) : (
          <p className="text-[14px] leading-relaxed text-fg-faint">
            {lang === "es"
              ? "Pasa el cursor por encima para que los objetos se enciendan; haz clic en uno para saber más."
              : "Hover to light the objects up; click one to read about it."}
          </p>
        )}
      </div>
    </div>
  );
}
