import Image from "next/image";
import { SITE } from "@/lib/site";
import { SHOWROOM_PHOTOS } from "@/components/sections/Showroom";

// The showroom in the sister site's "Visit the Design Center" layout: the invitation and visit details up top,
// then full-screen showroom photos that stack over each other as you scroll (each one sticks, the next slides over).
// Photos come from SHOWROOM_PHOTOS (components/sections/Showroom.tsx), the one list the photo updates edit,
// so new showroom photos appear here automatically. LABELS names the ones we know; others use a short label.
const LABELS: Record<string, string> = {
  "/images/hdc-showroom-floor.webp": "Showroom floor",
  "/images/sr-wide.webp": "Kitchen displays",
  "/images/sr-showplace.webp": "Showplace kitchen",
  "/images/sr-waterfall-island.webp": "Waterfall island",
  "/images/sr-sage-walnut.webp": "Sage & walnut",
  "/images/sr-lectus.webp": "Lectus kitchen",
  "/images/sr-showers.webp": "Shower displays",
  "/images/sr-vanity.webp": "Bath vanity",
  "/images/sr-slab-tub.webp": "Slabs & tub",
  "/images/sr-wetbar.webp": "Walnut wet bar",
  "/images/sr-pantry.webp": "Oak pantry",
  "/images/hdc-reception.webp": "Front desk",
};
const ROOMS = SHOWROOM_PHOTOS.map((p) => ({ ...p, label: LABELS[p.src] ?? "Showroom" }));

const pad = (n: number) => String(n).padStart(2, "0");

export default function LuxShowroom() {
  return (
    <section className="lxr on-light" id="showroom">
      <div className="lx-wrap lxr-intro">
        <div className="lx-rv">
          <div className="eyebrow">Heritage Design Center Showroom</div>
          <h2 className="h2">Design, materials and showroom, <em>all under one roof.</em></h2>
          <p>Visit our showroom in Lacey to see cabinetry, stone, tile, plumbing fixtures and hardware on display, and make every selection side by side with a designer.</p>
          <div className="btns">
            <a className="btn btn-ink" href="/contact">Book a showroom visit →</a>
            <a className="btn" href="https://www.heritagedesignctr.com" target="_blank" rel="noopener">heritagedesignctr.com ↗</a>
          </div>
        </div>
        <dl className="lxr-visit lx-rv">
          <div><dt>Address</dt><dd><a href={SITE.directions} target="_blank" rel="noopener">{SITE.street}<br />{SITE.city}, {SITE.region} {SITE.zip}</a></dd></div>
          <div><dt>Hours</dt><dd>Mon–Fri 9:00–5:30<br />Saturday by appointment</dd></div>
          <div><dt>Showroom</dt><dd><a href={SITE.showroomTel}>{SITE.showroomPhone}</a></dd></div>
          <div><dt>On display</dt><dd>Cabinetry · Stone · Tile · Fixtures · Hardware</dd></div>
        </dl>
      </div>

      <div className="lxr-stack">
        {ROOMS.map((r, i) => (
          <div key={r.src} className="lxr-room" style={{ zIndex: i + 1 }}>
            <figure className="lxr-frame" data-lx-first={i === 0 || undefined}>
              <Image src={r.src} alt={r.alt} fill sizes="100vw" />
              <figcaption>
                <span className="lxr-count">{pad(i + 1)} / {pad(ROOMS.length)}</span>
                <span className="lxr-name">{r.label}</span>
              </figcaption>
            </figure>
          </div>
        ))}
      </div>
    </section>
  );
}
