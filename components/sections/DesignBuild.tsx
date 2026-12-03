"use client";

import { useEffect, useRef } from "react";
import "@/app/design-build.css";

// Homepage "Design + Build" statement: an italic serif "Design", a chrome cross and a sans "Build".
// As it scrolls into view the two words slide in from the page edges and the cross turns into place.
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
      // 0 as the row enters at the bottom of the screen, 1 once it is 60% of the way up
      const p = Math.max(0, Math.min(1, (vh - r.top) / (vh * 0.4)));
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
      <p className="db-row">
        <span className="db-word db-left db-serif">Design</span>
        <span className="db-cross" aria-hidden="true"><i /><i /><i /><i /></span>
        <span className="sr-only"> and </span>
        <span className="db-word db-right db-sans">Build</span>
      </p>
    </section>
  );
}
