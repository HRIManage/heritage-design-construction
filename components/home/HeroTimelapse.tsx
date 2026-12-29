"use client";

import { useEffect, useRef, useState } from "react";
import { HERO_FILM } from "@/lib/home";

// The building going up, from bare lot to finished, behind the homepage headline. It plays once and holds on the
// finished building. The photo of the finished building sits underneath, so visitors who prefer reduced motion or
// save data, and browsers that block autoplay, simply see that. scripts/hero-timelapse.py makes the clip.
type State = "waiting" | "playing" | "paused" | "ended" | "off";

export default function HeroTimelapse() {
  const ref = useRef<HTMLVideoElement>(null);
  const [state, setState] = useState<State>("waiting");

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const root = document.documentElement;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    const still = saveData || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let live = true;
    const start = () => {
      if (still) return setState("off");
      video.muted = true; // autoplay needs the property set, not only the attribute
      video.play().catch(() => live && setState("off"));
    };
    // If the opening screen is up, wait until it lifts so nobody misses the start.
    const intro = new MutationObserver(() => {
      if (root.classList.contains("intro-on")) return;
      intro.disconnect();
      start();
    });
    if (root.classList.contains("intro-on")) intro.observe(root, { attributes: true, attributeFilter: ["class"] });
    else queueMicrotask(() => live && start());
    return () => {
      live = false;
      intro.disconnect();
    };
  }, []);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    if (state === "playing") video.pause();
    else video.play().catch(() => setState("off"));
  };

  const label = state === "playing" ? "Pause" : state === "ended" ? "Replay" : "Play";
  return (
    <>
      <div className="lxh-film" data-lx-parallax data-state={state} aria-hidden="true">
        <video
          ref={ref}
          muted
          playsInline
          preload="none"
          poster={HERO_FILM.first}
          tabIndex={-1}
          onPlay={() => setState("playing")}
          onPause={(e) => !e.currentTarget.ended && setState("paused")}
          onEnded={() => setState("ended")}
        >
          <source src={HERO_FILM.phone} type="video/mp4" media="(max-width: 640px)" />
          <source src={HERO_FILM.wide} type="video/mp4" onError={() => setState("off")} />
        </video>
      </div>
      {(state === "playing" || state === "paused" || state === "ended") && (
        <button type="button" className="lxh-play" onClick={toggle} aria-label={`${label} the construction time-lapse`}>
          <svg viewBox="0 0 12 12" aria-hidden="true">
            {state === "playing" ? <path d="M2.5 1.5h2.4v9H2.5zM7.1 1.5h2.4v9H7.1z" /> : <path d="M2.5 1v10l8-5z" />}
          </svg>
          {label}
        </button>
      )}
    </>
  );
}
