import { BRANDS } from "@/components/sections/Brands";
import { SITE } from "@/lib/site";
import PhotoDeck from "@/components/ui/PhotoDeck";

// Real photos of the Lacey showroom.
export const SHOWROOM_PHOTOS = [
  { src: "/images/hdc-showroom-floor.webp", alt: "The Heritage Design Center showroom floor with full kitchen displays and a waterfall island" },
  { src: "/images/sr-wide.webp", alt: "Lectus and Showplace kitchen displays across the showroom" },
  { src: "/images/sr-showplace.webp", alt: "A Showplace kitchen display with a waterfall island and brass stools" },
  { src: "/images/sr-waterfall-island.webp", alt: "A waterfall quartz island with white oak cabinetry" },
  { src: "/images/sr-sage-walnut.webp", alt: "Sage green and walnut cabinetry with a quartz top" },
  { src: "/images/sr-lectus.webp", alt: "A Lectus kitchen display in sage green and dark wood" },
  { src: "/images/sr-showers.webp", alt: "Two walk-in shower displays in brass and matte black" },
  { src: "/images/sr-vanity.webp", alt: "A white oak double vanity display with brass mirrors" },
  { src: "/images/sr-slab-tub.webp", alt: "Quartz slab samples beside a tub and shower display" },
  { src: "/images/sr-wetbar.webp", alt: "A walnut wet bar display with wine storage" },
  { src: "/images/sr-pantry.webp", alt: "A rustic oak pantry display with a glass-door refrigerator" },
  { src: "/images/hdc-reception.webp", alt: "The Heritage Design Center front desk and waiting area" },
];

// Showroom split. On the homepage `extras` adds the photo deck and the brand logo strip.
export default function Showroom({ extras = false }: { extras?: boolean }) {
  return (
    <section className={`bg-off on-light${extras ? " sr-home" : ""}`} id="showroom">
      <div className="split">
        {extras ? (
          <PhotoDeck photos={SHOWROOM_PHOTOS} label="Showroom photos" />
        ) : (
          <div className="sphoto" role="img" aria-label={SHOWROOM_PHOTOS[0].alt} style={{ backgroundImage: `url(${SHOWROOM_PHOTOS[0].src})` }}></div>
        )}
        <div className="copy">
          <div className="eyebrow">Heritage Design Center Showroom</div>
          <h2 className="h2">Design, materials and showroom, <em>all under one roof.</em></h2>
          <p>Visit our showroom in Lacey to see cabinetry, stone, tile, plumbing fixtures and hardware on display, and make every selection side by side with a designer.</p>
          <dl className="sr-visit">
            <div><dt>Address</dt><dd><a href={SITE.directions} target="_blank" rel="noopener">{SITE.street}<br />{SITE.city}, {SITE.region} {SITE.zip}</a></dd></div>
            <div><dt>Hours</dt><dd>Mon–Fri 9:00–5:30<br />Saturday by appointment</dd></div>
            <div><dt>Showroom</dt><dd><a href={SITE.showroomTel}>{SITE.showroomPhone}</a></dd></div>
          </dl>
          <div className="btns"><a className="btn btn-ink" href="/contact">Book a showroom visit →</a><a className="btn" href="https://www.heritagedesignctr.com" target="_blank" rel="noopener">heritagedesignctr.com ↗</a></div>
        </div>
      </div>
      {extras && (
        <div className="wrap sr-extra">
          <ul className="sr-logos" aria-label="Brands on display in our showroom">
            {BRANDS.map((b) => <li key={b.src}><img src={b.src} alt={b.alt} loading="lazy" /></li>)}
          </ul>
        </div>
      )}
    </section>
  );
}
