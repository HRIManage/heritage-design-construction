import Image from "next/image";
import { BRANDS } from "@/components/sections/Brands";

// Services as the sister site's "what we offer" row: tall photo panels that widen on hover and reveal a line of
// copy, then the brand logos gliding past in a marquee. The office building our team built is the commercial card.
const CARDS = [
  { t: "Kitchens", p: "Custom kitchens, the 10-Day Kitchen Program and cabinet refacing.", img: "/images/sr-showplace.webp", href: "/services/remodeling-services/kitchen-remodeling", tag: "Residential" },
  { t: "Bathrooms", p: "Primary suites, Fast Bath conversions and spa-style showers.", img: "/images/sr-showers.webp", href: "/services/remodeling-services/bathroom-remodeling", tag: "Residential" },
  { t: "Whole home & ADU", p: "Whole-home remodels, additions and ADUs, designed and built by one team.", img: "/images/wh-open-plan.webp", href: "/services/remodeling-services/whole-home-remodeling", tag: "Residential" },
  { t: "Commercial", p: "New builds and commercial construction. Our team built the Lacey building our showroom calls home.", img: "/images/hdc-building.webp", href: "/services/construction-services/commercial-construction", tag: "New & commercial", pos: "70% 60%" },
  { t: "Tenant improvements", p: "Build-outs for offices, lobbies and storefronts across the South Sound.", img: "/images/office-lobby.webp", href: "/services/construction-services/commercial-construction/tenant-improvements-ti", tag: "New & commercial" },
  { t: "Design", p: "Space planning, 3D renderings and every selection made with a designer in our Lacey showroom.", img: "/images/hdc-showroom-floor.webp", href: "/services/design-services", tag: "Showroom" },
];

export default function LuxServices() {
  return (
    <section className="lxs on-light" id="services">
      <div className="lx-wrap lxs-head lx-rv">
        <div>
          <div className="eyebrow">Our services</div>
          <h2 className="h2">Built with purpose. <em>Designed to endure.</em></h2>
        </div>
        <div className="lxs-side">
          <p>From a single kitchen to a whole home or a commercial build-out, one team carries your project from first sketch to final walkthrough.</p>
          <a className="link" href="/services">All services →</a>
        </div>
      </div>

      <ul className="lx-wrap lxs-row">
        {CARDS.map((c, i) => (
          <li key={c.t} className="lxs-card lx-clip" style={{ "--i": i } as React.CSSProperties}>
            <a href={c.href}>
              <Image src={c.img} alt="" fill sizes="(max-width: 860px) 100vw, 40vw" style={"pos" in c ? { objectPosition: c.pos } : undefined} />
              <span className="lxs-shade" aria-hidden="true"></span>
              <span className="lxs-bar" aria-hidden="true"></span>
              <span className="lxs-copy">
                <span className="lxs-tag">{c.tag}</span>
                <span className="lxs-t">{c.t}</span>
                <span className="lxs-p">{c.p}</span>
                <span className="lxs-go">Explore <i aria-hidden="true">→</i></span>
              </span>
            </a>
          </li>
        ))}
      </ul>

      <div className="lxs-brands">
        <div className="lxs-brands-head lx-rv">
          <i aria-hidden="true"></i>
          <span>Our trusted partners</span>
          <i aria-hidden="true"></i>
        </div>
        <p className="lx-rv">Brands on display in our showroom.</p>
        <div className="lx-marquee" aria-label="Brands on display in our showroom">
          <ul className="lx-marquee-track">
            {[...BRANDS, ...BRANDS].map((b, i) => (
              <li key={i} aria-hidden={i >= BRANDS.length || undefined}>
                <img src={b.src} alt={i < BRANDS.length ? b.alt : ""} loading="lazy" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
