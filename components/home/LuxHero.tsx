import Image from "next/image";
import HeroTimelapse from "@/components/home/HeroTimelapse";
import { HERO, HERO_FILM } from "@/lib/home";
import { SITE } from "@/lib/site";

// Homepage opener, laid out like the sister site's hero: a label, the brand line, a two-line headline with the
// silver italic phrase, the intro, two buttons and a frosted "showroom open" note; a card on the right points to
// commercial construction. Behind it, a time-lapse of the building going up plays once. It drifts with the scroll (components/SiteMotion.tsx).
export default function LuxHero() {
  return (
    <section className="lxh hero" id="hero">
      <div className="lxh-bg" data-lx-parallax aria-hidden="true">
        <Image src={HERO_FILM.finished} alt="" fill preload sizes="100vw" />
      </div>
      <HeroTimelapse />
      <div className="lxh-shade" aria-hidden="true"></div>

      <div className="lxh-inner">
        <span className="lxh-label">{HERO.eyebrow}</span>
        <h1>
          <span className="lxh-brand">{HERO.kicker}</span>
          <span className="lxh-l1">{HERO.title}</span>
          <em className="lxh-l2">{HERO.titleEm}</em>
        </h1>
        <p className="lxh-sub">{HERO.sub}</p>
        <div className="lxh-ctas">
          <a className="btn btn-chrome" href="/contact">Book a consultation →</a>
          <a className="btn" href={SITE.tel}>Call {SITE.phone}</a>
        </div>
        <a className="lxh-note" href={SITE.directions} target="_blank" rel="noopener">
          <i className="lxh-dot" aria-hidden="true"></i>
          Showroom open · {SITE.street}, {SITE.city} {SITE.region}
        </a>
      </div>

      <a className="lxh-card" href="/services/construction-services/commercial-construction">
        <span className="lxh-card-img" aria-hidden="true">
          <Image src="/images/hdc-exterior.webp" alt="" fill sizes="120px" />
        </span>
        <span className="lxh-card-copy">
          <b>New &amp; commercial construction</b>
          <small>New builds, commercial construction and tenant improvements across the South Sound.</small>
          <span className="lxh-card-go">Explore construction <i aria-hidden="true">→</i></span>
        </span>
      </a>

      <span className="lxh-scroll" aria-hidden="true"><i></i>Scroll</span>
    </section>
  );
}
