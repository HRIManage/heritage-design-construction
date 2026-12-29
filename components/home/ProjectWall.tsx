"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// The sister site's "Projects we're proud of" photo wall in HDC colors: two staggered rows of portrait and landscape
// prints that glide sideways as the page scrolls (desktop) or swipe sideways (phones). Hovering a print enlarges it and
// shows its caption; every print opens the portfolio. Client projects only: showroom displays stay out.
const WALL = [
  { src: "/images/pf-honey-oak.webp", t: "Honey oak kitchen", line: "Warm oak with a waterfall quartz island", cat: "Kitchen" },
  { src: "/images/fb-after.webp", t: "Hex tile bath", line: "A mosaic floor with black fixtures", cat: "Bath", pos: "50% 70%" },
  { src: "/images/pf-cherry-slab.webp", t: "Cherry shaker kitchen", line: "Rich wood and a marble slab backsplash", cat: "Kitchen" },
  { src: "/images/pf-greige-peninsula.webp", t: "Skylight kitchen", line: "Greige shaker and a waterfall peninsula", cat: "Kitchen" },
  { src: "/images/pf-cream-bath.webp", t: "Cream primary bath", line: "A freestanding tub and a glass shower", cat: "Bath" },
  { src: "/images/rf-after.webp", t: "Classic white kitchen", line: "White cabinets with black granite", cat: "Kitchen" },
  { src: "/images/pf-essential.webp", t: "Spa bath", line: "A calm primary bathroom", cat: "Bath" },
  { src: "/images/pf-blue-beadboard.webp", t: "Blue and white kitchen", line: "Blue cabinetry around a long island", cat: "Kitchen" },
  { src: "/images/pf-coastal.webp", t: "Soft grey kitchen", line: "A long white island under pendants", cat: "Kitchen" },
  { src: "/images/pf-warm-oak-bath.webp", t: "Warm oak bath", line: "An oak vanity with built-in shelves", cat: "Bath" },
  { src: "/images/pf-loft-oak.webp", t: "Loft oak kitchen", line: "Oak cabinets against white brick", cat: "Kitchen" },
  { src: "/images/pf-university.webp", t: "White and navy kitchen", line: "White shaker around a navy island", cat: "Kitchen" },
  { src: "/images/pf-midnight.webp", t: "Navy island kitchen", line: "Navy cabinets and a white quartz island", cat: "Kitchen" },
  { src: "/images/pf-oak-island.webp", t: "Light oak kitchen", line: "Quartz waterfall island and oak", cat: "Kitchen" },
];

const SHAPE = ["p", "l", "l", "p", "l", "l", "p", "l", "l", "p", "l", "p", "l", "l"];

function columns<T>(items: T[]) {
  const cols: { item: T; i: number }[][] = [];
  items.forEach((item, i) => {
    if (i % 2 === 0) cols.push([]);
    cols[cols.length - 1].push({ item, i });
  });
  return cols;
}

export default function ProjectWall() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(el.querySelectorAll(".pw-tile"), { opacity: 0, y: 36 }, {
        opacity: 1, y: 0, duration: 1, ease: "power3.out", stagger: 0.06,
        scrollTrigger: { trigger: el, start: "top 85%", once: true },
        clearProps: "transform,opacity",
      });
      const mm = gsap.matchMedia();
      mm.add("(hover: hover) and (min-width: 861px)", () => {
        const track = el.querySelector<HTMLElement>(".pw-track")!;
        gsap.fromTo(track, { x: 0 }, {
          x: () => -Math.max(0, track.scrollWidth - el.clientWidth),
          ease: "none",
          scrollTrigger: { trigger: el, start: "top 45%", end: "bottom top", scrub: 1, invalidateOnRefresh: true },
        });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div className="pw-stage" ref={ref}>
      <div className="pw-track">
        {columns(WALL).map((col, c) => (
          <div className="pw-col" key={c}>
            {col.map(({ item: p, i }) => (
              <a key={p.src} href="/portfolio" className={`pw-tile ${SHAPE[i % SHAPE.length]}`} aria-label={`${p.t}: view the portfolio`}>
                <span className="pw-frame">
                  <Image src={p.src} alt={p.line} fill sizes="(max-width: 600px) 170px, 300px" draggable={false} style={p.pos ? { objectPosition: p.pos } : undefined} />
                  <span className="pw-cap" aria-hidden="true">
                    {p.t}
                    <small>{p.line}</small>
                  </span>
                </span>
                <span className="pw-meta" aria-hidden="true">
                  <span className="pw-num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="pw-name">{p.cat}</span>
                </span>
              </a>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
