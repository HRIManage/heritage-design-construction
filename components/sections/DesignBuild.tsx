"use client";

import { useEffect, useRef } from "react";
import "@/app/design-build.css";

// Homepage "Design + Build" statement: an italic serif "Design", a chrome cross and a sans "Build".
// The row stays pinned while you scroll through the section, and the words slide in from the page
// edges as you go, with the cross turning into place.
export default function DesignBuild() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const r = el.getBoundingClientRect();
      // The section is taller than the screen and its row stays pinned in the middle, so the words
      // move across a long stretch of scrolling: 0 as the section enters at the bottom of the
      // screen, 1 a little before the pinned row is released.
      const travel = vh + (r.height - vh) * 0.75;
      const p = Math.max(0, Math.min(1, (vh - r.top) / travel));
      el.style.setProperty("--p", p.toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={ref} className="db bg-paper" id="design-build" aria-label="Design and build">
      <div className="db-pin">
      <p className="db-row">
        <span className="db-word db-left db-serif">Design</span>
        <span className="db-cross" aria-hidden="true"><i /><i /><i /><i /></span>
        <span className="sr-only"> and </span>
        <span className="db-word db-right db-sans">Build</span>
      </p>
      </div>
    </section>
  );
}
