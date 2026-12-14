"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

/**
 * Subscribes to the user's reduced-motion preference.
 *
 * useSyncExternalStore rather than useEffect + setState: this is a value owned
 * by the browser, not derived state, and it must be correct on the very first
 * render so an animation never starts for someone who asked for stillness.
 */
function usePrefersReducedMotion() {
  const subscribe = useCallback((onChange: () => void) => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    // Server render: assume no preference, matching the CSS default.
    () => false,
  );
}

/**
 * Silent looping preview of a demo.
 *
 * Three things keep it cheap and polite:
 *
 *  - `preload="none"` plus an IntersectionObserver: the clip is only fetched
 *    once it is about to be seen, so landing on the page costs one small
 *    poster image rather than every video at once.
 *  - The poster is a real frame from the clip, so there is no flash of empty
 *    box before playback and no layout shift.
 *  - `prefers-reduced-motion` keeps the poster and never plays. Autoplaying
 *    motion is exactly what that setting exists to prevent.
 */
export function DemoPreview({
  mp4,
  webm,
  poster,
  alt,
  priority = false,
}: {
  mp4: string;
  webm: string;
  poster: string;
  alt: string;
  priority?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setActive(entry.isIntersecting);
        const video = videoRef.current;
        if (!video) return;
        if (entry.isIntersecting) {
          // play() rejects if the browser blocks autoplay; the poster stays,
          // which is a fine outcome, so the rejection is deliberately ignored.
          void video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { rootMargin: "200px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion]);

  return (
    <div ref={ref} className="relative aspect-[16/10] w-full overflow-hidden bg-bg">
      {/* The poster is always painted: it is the reduced-motion state, the
          pre-load state, and the fallback if the video cannot play. */}
      <Image
        src={poster}
        alt={alt}
        fill
        sizes="(max-width: 880px) 100vw, 880px"
        className="object-contain"
        priority={priority}
      />

      {reducedMotion ? null : (
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="none"
          aria-label={alt}
          className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-500 ${
            active ? "opacity-100" : "opacity-0"
          }`}
        >
          {active ? (
            <>
              <source src={webm} type="video/webm" />
              <source src={mp4} type="video/mp4" />
            </>
          ) : null}
        </video>
      )}
    </div>
  );
}
