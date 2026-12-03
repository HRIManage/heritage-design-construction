"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
gsap.config({ nullTargetWarn: false });

// Homepage motion, modeled on the sister site: the hero photo drifts slower than the page, blocks marked .lx-rv
// rise in, photo cards marked .lx-clip wipe open from the bottom, and the first showroom room grows from an inset
// frame to full width. Everything is visible without it; reduced-motion visitors get the page as is.
export default function LuxMotion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const bg = document.querySelector("[data-lx-parallax]");
      if (bg) {
        gsap.to(bg, { yPercent: 18, ease: "none", scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: true } });
      }

      gsap.utils.toArray<HTMLElement>(".lx-rv").forEach((el) => {
        if (el.getBoundingClientRect().bottom < 0) return; // already scrolled past
        gsap.fromTo(el, { y: 34, opacity: 0 }, {
          y: 0, opacity: 1, duration: 1.05, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      // photo cards: a staggered bottom-up wipe per row
      const groups = new Map<Element, HTMLElement[]>();
      gsap.utils.toArray<HTMLElement>(".lx-clip").forEach((el) => {
        const p = el.parentElement!;
        groups.set(p, [...(groups.get(p) || []), el]);
      });
      groups.forEach((cards, parent) => {
        gsap.fromTo(cards, { clipPath: "inset(100% 0% 0% 0%)" }, {
          clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "power4.inOut", stagger: 0.09,
          scrollTrigger: { trigger: parent, start: "top 85%", once: true },
        });
      });

      const first = document.querySelector("[data-lx-first]");
      if (first) {
        gsap.fromTo(first, { clipPath: "inset(7% 8% 7% 8%)" }, {
          clipPath: "inset(0% 0% 0% 0%)", ease: "none",
          scrollTrigger: { trigger: first, start: "top 95%", end: "top 5%", scrub: true },
        });
      }
    });
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 600);
    return () => { window.clearTimeout(t); ctx.revert(); };
  }, []);
  return null;
}
