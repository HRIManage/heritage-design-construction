"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// The sister site's showroom zoom: four showroom photos float around a framed centre photo; as you scroll, they
// drift away and the centre photo opens to fill the screen. Touch screens and reduced motion get a still photo.
const SIDES = [
  { src: "/images/sr-lectus.webp", cls: "z-1", alt: "A Lectus kitchen display with sage cabinets" },
  { src: "/images/sr-wetbar.webp", cls: "z-2", alt: "A walnut wet bar display" },
  { src: "/images/sr-pantry.webp", cls: "z-3", alt: "An oak pantry display with warm lighting" },
  { src: "/images/sr-showers.webp", cls: "z-4", alt: "Two walk-in shower displays" },
];

export default function ShowroomZoom({
  eyebrow = "Inside the showroom",
  title,
  image = "/images/hdc-showroom-floor.webp",
  alt = "Kitchen displays on the Heritage Design Center showroom floor in Lacey",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  image?: string;
  alt?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const wrap = ref.current;
    if (!wrap) return;
    if (ScrollTrigger.isTouch === 1 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStill(true);
      return;
    }
    const ctx = gsap.context(() => {
      const enter = { trigger: wrap, start: "top bottom", end: "top top", scrub: 1 };
      gsap.fromTo(".zg-center", { y: 120, opacity: 0.35 }, { y: 0, opacity: 1, ease: "power2.out", scrollTrigger: enter });
      ([[".z-1", 180], [".z-2", 260], [".z-3", 220], [".z-4", 300]] as [string, number][]).forEach(([s, d]) =>
        gsap.fromTo(`.zg-side${s}`, { y: d, opacity: 0 }, { y: 0, opacity: 1, ease: "power2.out", scrollTrigger: enter }),
      );
      gsap
        .timeline({ scrollTrigger: { trigger: wrap, start: "top top", end: "bottom bottom", scrub: 1 } })
        .fromTo(".zg-center", { clipPath: "inset(24% 34% 18% 34%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "power1.inOut", duration: 1 }, 0)
        .fromTo(".zg-center img", { scale: 1.1 }, { scale: 1, ease: "power1.inOut", duration: 1 }, 0)
        .to(".zg-side.z-1", { xPercent: -140, yPercent: -40, opacity: 0, duration: 0.8 }, 0)
        .to(".zg-side.z-2", { xPercent: -120, yPercent: 50, opacity: 0, duration: 0.8 }, 0)
        .to(".zg-side.z-3", { xPercent: 140, yPercent: -40, opacity: 0, duration: 0.8 }, 0)
        .to(".zg-side.z-4", { xPercent: 120, yPercent: 50, opacity: 0, duration: 0.8 }, 0)
        .fromTo(".zg-text", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.3 }, 0.75);
    }, wrap);
    return () => ctx.revert();
  }, []);

  return (
    <section className={`zg${still ? " is-static" : ""}`} ref={ref} aria-label={eyebrow}>
      <div className="zg-sticky">
        {SIDES.map((s) => (
          <figure key={s.src} className={`zg-side ${s.cls}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.src} alt={s.alt} decoding="async" loading="lazy" />
          </figure>
        ))}
        <figure className="zg-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image} alt={alt} loading="lazy" decoding="async" />
          <div className="zg-text">
            <span className="eyebrow">{eyebrow}</span>
            <h2>{title}</h2>
          </div>
        </figure>
      </div>
    </section>
  );
}
