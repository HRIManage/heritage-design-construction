"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
gsap.config({ nullTargetWarn: false });

// Site-wide scroll motion, modeled on the sister site's ScrollAnimations and Showcase: hero photos drift slower
// than the page, blocks marked .lx-rv rise in, photos (.lx-clip, inner-page figures and split photos) wipe open from
// the bottom, and the first stacking showroom photo grows from an inset frame. Re-runs on every page. Everything is
// visible without it, and visitors who prefer reduced motion get the page as is.
const WIPE = ".lx-clip, .fig-clip, .split > .sphoto, .reasons-fig, .wr-fig, .cta2-fig";

export default function SiteMotion() {
  const path = usePathname();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      // hero photos: the homepage hero and every inner page's hero
      document.querySelectorAll("[data-lx-parallax], .phero .bgimg").forEach((bg) => {
        const hero = bg.closest("section") ?? bg;
        gsap.to(bg, { yPercent: 16, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });
      });

      gsap.utils.toArray<HTMLElement>(".lx-rv").forEach((el) => {
        if (el.getBoundingClientRect().bottom < 0) return; // already scrolled past
        gsap.fromTo(el, { y: 34, opacity: 0 }, {
          y: 0, opacity: 1, duration: 1.05, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      // photos: a staggered bottom-up wipe per row
      const groups = new Map<Element, HTMLElement[]>();
      gsap.utils.toArray<HTMLElement>(WIPE).forEach((el) => {
        if (el.closest(".hero, .phero, .walk") || el.getBoundingClientRect().bottom < 0) return;
        const p = el.parentElement!;
        groups.set(p, [...(groups.get(p) || []), el]);
      });
      groups.forEach((items, parent) => {
        gsap.fromTo(items, { clipPath: "inset(100% 0% 0% 0%)" }, {
          clipPath: "inset(0% 0% 0% 0%)", duration: 1.25, ease: "power4.inOut", stagger: 0.09,
          scrollTrigger: { trigger: parent, start: "top 85%", once: true },
          clearProps: "clipPath",
        });
      });

      // closing call to action: the dark slab rises into place over the photo
      document.querySelectorAll(".cl-slab, .cf-slab").forEach((slab) => {
        if (slab.getBoundingClientRect().bottom < 0) return;
        gsap.from(slab, { y: 110, duration: 1.3, ease: "power3.out", clearProps: "transform", scrollTrigger: { trigger: slab.parentElement, start: "top 60%", once: true } });
      });

      document.querySelectorAll("[data-lx-first]").forEach((first) => {
        gsap.fromTo(first, { clipPath: "inset(7% 8% 7% 8%)" }, {
          clipPath: "inset(0% 0% 0% 0%)", ease: "none",
          scrollTrigger: { trigger: first, start: "top 95%", end: "top 5%", scrub: true },
        });
      });
    });
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 600);
    return () => { window.clearTimeout(t); ctx.revert(); };
  }, [path]);
  return null;
}
