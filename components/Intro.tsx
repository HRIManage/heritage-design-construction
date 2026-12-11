"use client";

import { useEffect, useState } from "react";
import "@/app/intro.css";

// Opening screen shown once per visit before the page is revealed: the "HERITAGE design + build" wordmark in
// black with a chrome cross, on white. The whole sequence (letters rise, cross turns in, the screen lifts away)
// runs in CSS (app/intro.css), so it still clears without JavaScript. This component only removes the screen
// once it has lifted, and the inline script in app/layout.tsx skips it for the rest of the visit.
const WORD = "HERITAGE".split("");
const TOTAL_MS = 3400; // matches the end of the lift-away animation in app/intro.css

export default function Intro() {
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    // Already seen this visit: the script in app/layout.tsx set .intro-skip, which hides the screen in CSS.
    if (!root.classList.contains("intro-on")) return;
    try {
      sessionStorage.setItem("hdc-intro", "1");
    } catch {}
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = setTimeout(() => {
      root.classList.remove("intro-on");
      setGone(true);
    }, reduce ? 1500 : TOTAL_MS);
    return () => clearTimeout(t);
  }, []);

  if (gone) return null;

  return (
    <div className="intro" aria-hidden="true">
      <div className="intro-mark">
        <span className="intro-word">
          {WORD.map((ch, i) => (
            <span key={i} style={{ "--i": i } as React.CSSProperties}>{ch}</span>
          ))}
        </span>
        <span className="intro-db">
          <span className="intro-d">design</span>
          <span className="intro-cross"><i /><i /><i /><i /></span>
          <span className="intro-b">build</span>
        </span>
      </div>
      <i className="intro-bar" />
    </div>
  );
}
