"use client";
import Image from "next/image";
import type React from "react";
import { useEffect, useRef, useState } from "react";
import "@/app/showroom-tour.css";

type Stop = { t: string; p: string; src: string; alt: string };

// A walk through the Lacey showroom: one large photo, numbered stops beside it.
// In the photo tour the section pins to the screen and the photos change as you scroll
// (one stop per stretch of scrolling). Clicking a stop scrolls to it.
type Mode = "3d" | "video" | "photos";

// tourUrl: a 3D walk-through embed (for example Matterport). tourVideo: an .mp4 path or a YouTube/Vimeo embed link.
// Until they exist, their tabs show a placeholder over a dimmed showroom photo.
export default function ShowroomTour({ stops, tourUrl, tourVideo }: { stops: Stop[]; tourUrl?: string; tourVideo?: string }) {
  const [i, setI] = useState(0);
  const [mode, setMode] = useState<Mode>(tourUrl ? "3d" : "photos");
  const ref = useRef<HTMLDivElement>(null);
  const n = stops.length;
  const scrolling = mode === "photos";

  // Scroll position inside the tall section picks the stop; --tp (0 to 1) drives the progress line.
  useEffect(() => {
    const el = ref.current;
    if (!el || !scrolling) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const run = r.height - window.innerHeight;
      const p = run > 0 ? Math.max(0, Math.min(1, -r.top / run)) : 0;
      el.style.setProperty("--tp", p.toFixed(4));
      setI(Math.min(n - 1, Math.floor(p * n)));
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
  }, [scrolling, n]);

  // Jump to a stop by scrolling to the middle of its stretch, so scroll and stop stay in step.
  const goTo = (k: number) => {
    const el = ref.current;
    if (!el) return;
    const run = el.offsetHeight - window.innerHeight;
    const top = el.getBoundingClientRect().top + window.scrollY + run * ((k + 0.5) / n);
    const smooth = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top, behavior: smooth ? "smooth" : "auto" });
  };

  const pick = (m: Mode) => {
    setMode(m);
    if (m === "photos") setI(0);
  };

  return (
    <div ref={ref} className={`tour-scroll${scrolling ? " is-scroll" : ""}`} style={{ "--n": n } as React.CSSProperties}>
      <div className="tour-pin">
        <div className="tour">
          <div className="tour-tabs" role="tablist" aria-label="Ways to tour the showroom">
            {([["3d", "3D walk-through"], ["video", "Video tour"], ["photos", "Photo tour"]] as [Mode, string][]).map(([m, l]) => (
              <button key={m} type="button" role="tab" aria-selected={mode === m} className={mode === m ? "on" : undefined} onClick={() => pick(m)}>{l}</button>
            ))}
          </div>
          <div className="tour-stage">
            {mode === "3d" && (tourUrl ? (
              <iframe src={tourUrl} title="3D walk-through of the Heritage showroom" allow="fullscreen; xr-spatial-tracking" allowFullScreen />
            ) : (
              <Soon img={stops[0].src} label="3D walk-through">[The 3D walk-through from the professional shoot goes here. Visitors will move room to room through the showroom.]</Soon>
            ))}
            {mode === "video" && (tourVideo ? (
              /\.mp4($|\?)/.test(tourVideo) ? (
                <video src={tourVideo} controls playsInline poster={stops[0].src} />
              ) : (
                <iframe src={tourVideo} title="Video tour of the Heritage showroom" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
              )
            ) : (
              <Soon img={stops[3].src} label="Video tour">[The showroom video from the professional shoot goes here.]</Soon>
            ))}
            {scrolling && stops.map((s, k) => (
              <figure key={s.src} className={k === i ? "on" : k < i ? "past" : undefined} aria-hidden={k !== i}>
                <Image src={s.src} alt={s.alt} fill sizes="(max-width: 860px) 100vw, 62vw" />
              </figure>
            ))}
            {scrolling && (
              <div className="tour-count" aria-live="polite">
                <b>{String(i + 1).padStart(2, "0")}</b> / {String(n).padStart(2, "0")}
                <span>{stops[i].t}</span>
              </div>
            )}
            {scrolling && (
              <div className={`tour-hint${i > 0 ? " gone" : ""}`} aria-hidden="true">
                Scroll to walk through <i />
              </div>
            )}
            {scrolling && <i className="tour-line" aria-hidden="true" />}
          </div>
          <ol className="tour-stops">
            {stops.map((s, k) => (
              <li key={s.t} className={k === i && scrolling ? "on" : undefined}>
                <button type="button" onClick={() => (scrolling ? goTo(k) : (pick("photos"), setTimeout(() => goTo(k), 60)))} aria-current={k === i && scrolling}>
                  <b>{s.t}</b>
                </button>
                <p>{s.p}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

function Soon({ img, label, children }: { img: string; label: string; children: React.ReactNode }) {
  return (
    <div className="tour-soon">
      <Image src={img} alt="" fill sizes="(max-width: 860px) 100vw, 62vw" />
      <div>
        <span className="tour-play" aria-hidden="true">▶</span>
        <b>{label}</b>
        <span className="tbd">{children}</span>
      </div>
    </div>
  );
}
