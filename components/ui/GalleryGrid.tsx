"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

// The sister site's gallery (heritagedesignctr.com/gallery) in HDC colors: photos at their own proportions in a
// masonry of columns, a caption that rises in on hover, optional filter chips with counts, and a full-screen viewer
// with arrows, Esc and arrow-key controls. Used by the portfolio page and every page's Gallery block.
export type GalleryPhoto = { src: string; alt: string; title?: string; tag?: string; place?: string; group?: string };

export default function GalleryGrid({
  photos,
  filters,
  start = "all",
  cols = 3,
}: {
  photos: GalleryPhoto[];
  filters?: { k: string; label: string }[];
  start?: string;
  cols?: 2 | 3;
}) {
  const [filter, setFilter] = useState(start);
  const [open, setOpen] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const visible = !filters || filter === "all" ? photos : photos.filter((p) => p.group === filter);
  const count = (k: string) => (k === "all" ? photos.length : photos.filter((p) => p.group === k).length);

  const close = () => {
    setOpen(null);
    lastFocus.current?.focus();
  };
  const step = (d: number) => setOpen((i) => (i === null ? i : (i + d + visible.length) % visible.length));

  useEffect(() => {
    if (open === null) return;
    closeRef.current?.focus();
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open === null]);

  const cur = open !== null ? visible[open] : null;

  return (
    <div className="gx">
      {filters && (
        <div className="gx-filters" role="group" aria-label="Filter photos">
          {[{ k: "all", label: "All" }, ...filters].map((f) => (
            <button key={f.k} type="button" className="gx-chip" aria-pressed={filter === f.k} onClick={() => setFilter(f.k)}>
              {f.label} <span className="n">{count(f.k)}</span>
            </button>
          ))}
        </div>
      )}

      <div className={`gx-grid gx-c${cols}`} key={filter}>
        {visible.map((p, i) => (
          <button
            key={p.src}
            type="button"
            className="gx-item"
            style={{ animationDelay: `${Math.min(i, 12) * 55}ms` }}
            onClick={(e) => {
              lastFocus.current = e.currentTarget;
              setOpen(i);
            }}
            aria-label={`View ${p.title ?? p.alt} full size`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.src} alt={p.alt} loading={i < 6 ? "eager" : "lazy"} decoding="async" />
            {(p.title || p.tag) && (
              <span className="gx-cap">
                {p.tag && <span className="gx-tag">{p.tag}</span>}
                {p.title && <span className="gx-title">{p.title}</span>}
                {p.place && <span className="gx-place">{p.place}</span>}
              </span>
            )}
            <span className="gx-zoom" aria-hidden="true">+</span>
          </button>
        ))}
      </div>

      {cur && createPortal(
        <div
          className="gx-view"
          role="dialog"
          aria-modal="true"
          aria-label={cur.title ?? cur.alt}
          data-lenis-prevent
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <button ref={closeRef} type="button" className="gx-btn gx-close" onClick={close} aria-label="Close">✕</button>
          {visible.length > 1 && <button type="button" className="gx-btn gx-prev" onClick={() => step(-1)} aria-label="Previous photo">←</button>}
          <figure key={cur.src}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={cur.src} alt={cur.alt} />
            <figcaption>
              {cur.tag && <span className="gx-tag">{cur.tag}</span>}
              <span className="gx-title">{cur.title ?? cur.alt}</span>
              <span className="gx-count">{String((open ?? 0) + 1).padStart(2, "0")} / {String(visible.length).padStart(2, "0")}</span>
            </figcaption>
          </figure>
          {visible.length > 1 && <button type="button" className="gx-btn gx-next" onClick={() => step(1)} aria-label="Next photo">→</button>}
        </div>,
        document.body,
      )}
    </div>
  );
}
