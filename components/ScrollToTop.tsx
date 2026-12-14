"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Starts every new page at the top.
 *
 * Next.js preserves scroll position across client-side navigation. Within one
 * page that is right — it keeps the browser's back/forward behaviour intact —
 * but moving to a *different* route it means arriving halfway down: clicking
 * "Demos" from the bottom of the home page landed past the heading and the
 * first entry.
 *
 * Only the pathname is watched, so an in-page `#section` link still scrolls to
 * its target rather than being yanked to the top. Browser back/forward restores
 * position before this runs on a popstate, which is the behaviour a reader
 * expects there.
 */
export function ScrollToTop() {
  const pathname = usePathname();

  useEffect(() => {
    // A hash means the reader asked for a specific section: leave it alone.
    if (window.location.hash) return;

    // `behavior: "instant"` is the whole point. globals.css sets
    // `html { scroll-behavior: smooth }` for in-page anchor links, and a bare
    // scrollTo(0, 0) inherits it — so arriving on a new route animated a long
    // glide up from the previous page's offset. That looked exactly like the
    // page scrolling itself down. Anchors keep their smooth scroll; only this
    // reset is instant.
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}
