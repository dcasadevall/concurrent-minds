"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/lib/i18n";

const options: { code: Lang; flag: string; label: string }[] = [
  { code: "en", flag: "🇬🇧", label: "English" },
  { code: "es", flag: "🇪🇸", label: "Español" },
];

/**
 * Language menu.
 *
 * A dropdown rather than a segmented toggle: the trigger shows the selected
 * language, the alternatives appear only when asked for.
 *
 * `scroll={false}` is load-bearing. Next.js preserves scroll position across
 * navigation, so switching language from halfway down the page landed the
 * reader at the same pixel offset in a translation of different height — it
 * read as being thrown to the bottom. Each link also targets the bare path,
 * dropping any `#section` the nav left in the URL.
 *
 * Flags are usually a poor proxy for languages (Spanish is not only Spain).
 * They earn their place here because the audience is specific: an evaluator
 * reading in Spain, and studio CTOs reading in English.
 */
export function LangMenu({ lang, path }: { lang: Lang; path: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const current = options.find((o) => o.code === lang)!;

  // Close on outside click and on Escape.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={lang === "es" ? "Cambiar idioma" : "Change language"}
        className="flex cursor-pointer items-center gap-1.5 rounded-full border border-line bg-bg-elevated px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-fg-muted transition-colors hover:border-accent hover:text-fg"
      >
        <span aria-hidden="true" className="text-[12px] leading-none">
          {current.flag}
        </span>
        {current.code}
        <svg
          viewBox="0 0 10 6"
          aria-hidden="true"
          className={`h-[6px] w-[10px] transition-transform ${open ? "rotate-180" : ""}`}
          fill="none"
        >
          <path
            d="M1 1l4 4 4-4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {open ? (
        <div
          role="menu"
          className="absolute right-0 z-50 mt-2 min-w-[136px] overflow-hidden rounded-lg border border-line bg-bg-elevated py-1 shadow-lg shadow-black/25"
        >
          {options.map((opt) => {
            const selected = opt.code === lang;
            return (
              <Link
                key={opt.code}
                href={`/${opt.code}${path}`}
                hrefLang={opt.code}
                scroll={false}
                role="menuitem"
                aria-current={selected ? "true" : undefined}
                onClick={() => setOpen(false)}
                className={[
                  "flex items-center gap-2.5 px-3 py-1.5 text-[13px] transition-colors",
                  selected ? "text-accent" : "text-fg-muted hover:bg-accent-soft hover:text-fg",
                ].join(" ")}
              >
                <span aria-hidden="true" className="text-[13px] leading-none">
                  {opt.flag}
                </span>
                <span className="flex-1">{opt.label}</span>
                {selected ? (
                  <svg viewBox="0 0 12 12" aria-hidden="true" className="h-3 w-3" fill="none">
                    <path
                      d="M2.5 6.5l2.5 2.5 4.5-5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ) : null}
              </Link>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
