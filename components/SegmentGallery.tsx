"use client";

import Image from "next/image";
import { useState } from "react";
import { SegmentPlayer, type Clip } from "./SegmentPlayer";

/**
 * The carousel, and the form that adds to it.
 *
 * Pre-made clips load first and always. The generator sits beneath them, so a
 * visitor who arrives on a day when the daily ceiling is spent still sees a
 * working demo rather than an error — the pre-made videos are the proof, and
 * making one is the flourish.
 */

type Props = {
  endpoint: string;
  /** The carousel as the server saw it. Generated clips are prepended client-side. */
  initial: Clip[];
  labels: {
    heading: string;
    blurb: string;
    placeholder: string;
    generate: string;
    generating: string;
    empty: string;
    limitVisitor: string;
    limitGlobal: string;
    failed: string;
    of: string;
    close: string;
    segments: string;
    remaining: string;
    share: string;
    copied: string;
  };
};

type State =
  | { status: "idle" }
  | { status: "working"; step: string }
  | { status: "error"; message: string };

export function SegmentGallery({ endpoint, initial, labels }: Props) {
  const [clips, setClips] = useState<Clip[]>(initial);
  const [open, setOpen] = useState<number | null>(null);
  const [input, setInput] = useState("");
  const [state, setState] = useState<State>({ status: "idle" });
  const [remaining, setRemaining] = useState<number | null>(null);

  // The carousel arrives rendered from the server, so there is no effect here
  // and nothing to fetch on load. A freshly generated clip is prepended to
  // what the server sent rather than refetching the list, which also means the
  // new video is first — where whoever just waited for it will look.
  const generate = async () => {
    if (input.trim().length < 3) return;
    setState({ status: "working", step: "" });
    try {
      const res = await fetch(`${endpoint}/api/generate`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ input }),
      });
      const body = (await res.json()) as Record<string, unknown>;

      if (res.status === 429) {
        setState({
          status: "error",
          message: body["reason"] === "global" ? labels.limitGlobal : labels.limitVisitor,
        });
        return;
      }
      if (!res.ok) {
        setState({ status: "error", message: String(body["error"] ?? labels.failed) });
        return;
      }

      if (typeof body["remaining"] === "number") setRemaining(body["remaining"] as number);
      setState({ status: "idle" });
      setInput("");
      setClips((current) => [body as unknown as Clip, ...current]);
      // Open what they just made: they waited for it.
      setOpen(0);
    } catch {
      setState({ status: "error", message: labels.failed });
    }
  };

  const working = state.status === "working";

  return (
    <>
      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-[repeat(auto-fill,minmax(180px,1fr))] sm:gap-4">
        {clips.map((clip, i) => (
          <button
            key={clip.id}
            onClick={() => setOpen(i)}
            className="group relative aspect-[9/16] overflow-hidden rounded-xl border border-line bg-bg-elevated"
          >
            {clip.poster ? (
              <Image
                src={clip.poster}
                alt=""
                fill
                sizes="(max-width: 640px) 50vw, 200px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                unoptimized
              />
            ) : null}
            <span className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/80 to-transparent" />
            <span className="absolute left-1/2 top-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-black/45 text-white backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
              <svg viewBox="0 0 24 24" className="ml-0.5 size-5" fill="currentColor">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
            <span className="absolute inset-x-0 bottom-0 p-2.5 text-left">
              {clip.title ? (
                <span className="line-clamp-2 block text-[12px] font-medium leading-snug text-white">
                  {clip.title}
                </span>
              ) : null}
              <span className="mt-0.5 block font-mono text-[10px] text-white/70">
                {clip.segments} {labels.segments} · {clip.seconds.toFixed(0)}s
              </span>
            </span>
          </button>
        ))}
      </div>

      {clips.length === 0 ? (
        <p className="mt-8 rounded-xl border border-line bg-bg-elevated p-6 text-[14px] text-fg-muted">
          {labels.empty}
        </p>
      ) : null}

      <div className="mt-10 rounded-xl border border-line bg-bg-elevated p-5 sm:p-6">
        <h2 className="text-[15px] font-semibold tracking-tight">{labels.heading}</h2>
        <p className="mt-1.5 text-[14px] leading-relaxed text-fg-muted">{labels.blurb}</p>

        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !working && input.trim().length >= 3) void generate();
          }}
          placeholder={labels.placeholder}
          maxLength={300}
          disabled={working}
          className="mt-4 w-full rounded-lg border border-line bg-surface px-3.5 py-3 text-[15px] text-fg disabled:opacity-60"
        />

        <div className="mt-3 flex flex-wrap items-center gap-3">
          <button
            onClick={() => void generate()}
            disabled={working || input.trim().length < 3}
            className="rounded-lg bg-accent px-4 py-2.5 text-[14px] font-medium text-accent-fg transition-colors hover:bg-accent-hover disabled:opacity-40"
          >
            {working ? labels.generating : labels.generate}
          </button>
          {remaining !== null ? (
            <span className="font-mono text-[12px] text-fg-muted">
              {remaining} {labels.remaining}
            </span>
          ) : null}
          {state.status === "error" ? (
            <span className="text-[13px] text-fg-muted">{state.message}</span>
          ) : null}
        </div>
      </div>

      {open !== null ? (
        <SegmentPlayer
          clips={clips}
          startAt={open}
          onClose={() => setOpen(null)}
          labels={{
            of: labels.of,
            close: labels.close,
            segments: labels.segments,
            share: labels.share,
            copied: labels.copied,
          }}
        />
      ) : null}
    </>
  );
}
