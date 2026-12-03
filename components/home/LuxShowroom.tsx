import Image from "next/image";
import { SITE } from "@/lib/site";

// The showroom in the sister site's "Visit the Design Center" layout: the invitation and visit details up top,
// then full-screen showroom photos that stack over each other as you scroll (each one sticks, the next slides over).
const ROOMS = [
  { src: "/images/hdc-showroom-floor.webp", label: "Showroom floor", alt: "The Heritage Design Center showroom floor with full kitchen displays and a waterfall island" },
  { src: "/images/sr-lectus.webp", label: "Lectus kitchen", alt: "A Lectus kitchen display in sage green and dark wood" },
  { src: "/images/sr-showplace.webp", label: "Showplace kitchen", alt: "A Showplace kitchen display with a waterfall island" },
  { src: "/images/sr-wetbar.webp", label: "Walnut wet bar", alt: "A walnut wet bar display with wine storage" },
  { src: "/images/sr-vanity.webp", label: "Bath vanity", alt: "A white oak double vanity display" },
  { src: "/images/sr-showers.webp", label: "Shower displays", alt: "Two walk-in shower displays" },
  { src: "/images/hdc-reception.webp", label: "Front desk", alt: "The Heritage Design Center front desk and waiting area" },
];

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
