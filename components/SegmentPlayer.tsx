"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * A vertical player for generated videos.
 *
 * The convention is the one every phone user already knows: full-height video,
 * tap the right half to advance and the left to go back, swipe to move between
 * clips. Nothing here is novel, and that is deliberate — the demo is about what
 * made the videos, so the way they are watched should cost the viewer no
 * attention at all.
 */

export type Clip = {
  id: string;
  url: string;
  poster: string;
  /** What the model called it. Absent on older entries. */
  title?: string;
  seconds: number;
  segments: number;
};

type Props = {
  clips: Clip[];
  startAt: number;
  onClose: () => void;
  labels: { of: string; close: string; segments: string; share: string; copied: string };
};

export function SegmentPlayer({ clips, startAt, onClose, labels }: Props) {
  const [index, setIndex] = useState(startAt);
  const [shared, setShared] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const touchStart = useRef<number | null>(null);

  const go = useCallback(
    (delta: number) => {
      setIndex((i) => {
        const next = i + delta;
        if (next < 0 || next >= clips.length) return i;
        return next;
      });
    },
    [clips.length],
  );

  // Moving between clips resets playback: a video resumed from where it was
  // left reads as a glitch rather than as a feature.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    void video.play().catch(() => {
      // Autoplay with sound is refused until the viewer has interacted. They
      // opened the player by tapping, so this is rare — and a paused first
      // frame is a reasonable outcome, not an error worth surfacing.
    });
  }, [index]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" || e.key === "ArrowDown") go(1);
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") go(-1);
    };
    window.addEventListener("keydown", onKey);
    // The page behind must not scroll while the player is over it.
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [go, onClose]);

  const clip = clips[index];
  if (!clip) return null;

  /**
   * Share the video itself, not the page it was watched on.
   *
   * The native sheet on a touch device, where it is the whole point: it
   * reaches the apps people actually send things in. The clipboard on a
   * desktop, where the same sheet is a worse experience than a copied link —
   * desktop Chrome implements `navigator.share`, so feature-detection alone
   * picks the wrong branch and the button appears to do nothing.
   *
   * The copy is confirmed in the label, because a copy that gives no sign of
   * having happened is indistinguishable from a button that is broken.
   */
  const share = async () => {
    const url = clip.url;
    // Read off `window` rather than testing `navigator` directly: narrowing on
    // `"share" in navigator` leaves TypeScript believing the else-branch is
    // unreachable, and the clipboard call then fails to compile.
    const nav = typeof window === "undefined" ? undefined : window.navigator;
    if (!nav) return;
    // Coarse pointer: a finger. That, not the presence of the API, is what
    // distinguishes a device where the share sheet is the right answer.
    const touch = window.matchMedia("(pointer: coarse)").matches;
    try {
      if (touch && typeof nav.share === "function") {
        await nav.share({ url, title: clip.title ?? "" });
        return;
      }
      await nav.clipboard.writeText(url);
      setShared(true);
      setTimeout(() => setShared(false), 2000);
    } catch {
      // A cancelled share sheet rejects, and so does a clipboard the browser
      // refuses. Neither is worth telling the viewer about.
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onTouchStart={(e) => {
        touchStart.current = e.touches[0]?.clientY ?? null;
      }}
      onTouchEnd={(e) => {
        const start = touchStart.current;
        const end = e.changedTouches[0]?.clientY;
        if (start == null || end == null) return;
        // A swipe, not a tap: anything under 40px is the latter.
        if (Math.abs(end - start) > 40) go(end < start ? 1 : -1);
        touchStart.current = null;
      }}
    >
      <button
        onClick={() => void share()}
        aria-label={labels.share}
        className="absolute right-16 top-4 z-10 flex h-10 items-center gap-2 rounded-full bg-white/10 px-3.5 text-[13px] text-white transition-colors hover:bg-white/20"
      >
        {shared ? (
          labels.copied
        ) : (
          <>
            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 12v7a1 1 0 001 1h14a1 1 0 001-1v-7M12 15V3m0 0L8 7m4-4l4 4" />
            </svg>
            {labels.share}
          </>
        )}
      </button>

      <button
        onClick={onClose}
        aria-label={labels.close}
        className="absolute right-4 top-4 z-10 grid size-10 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
      >
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>

      <div className="relative h-full max-h-[92vh] w-auto" style={{ aspectRatio: "9 / 16" }}>
        <video
          ref={videoRef}
          key={clip.id}
          src={clip.url}
          poster={clip.poster}
          className="h-full w-full rounded-xl bg-black object-contain"
          playsInline
          controls
          autoPlay
          onEnded={() => go(1)}
        />

        {/* Tap targets sit beside the video rather than over it, so the
            browser's own controls stay reachable. */}
        {index > 0 ? (
          <button
            onClick={() => go(-1)}
            aria-label="Previous"
            className="absolute -left-14 top-1/2 hidden size-10 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:grid"
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
        ) : null}
        {index < clips.length - 1 ? (
          <button
            onClick={() => go(1)}
            aria-label="Next"
            className="absolute -right-14 top-1/2 hidden size-10 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:grid"
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        ) : null}
      </div>

      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 text-center font-mono text-[11px] text-white/60">
        {index + 1} {labels.of} {clips.length} · {clip.segments} {labels.segments} · {clip.seconds.toFixed(0)}s
      </div>
    </div>
  );
}
