import { SITE } from "@/lib/site";
import ShowroomStack from "@/components/sections/ShowroomStack";

// The showroom in the sister site's "Visit the Design Center" layout: the invitation and visit details up top,
// then the stacking full-screen showroom photos (components/sections/ShowroomStack.tsx).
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

      <ShowroomStack />
    </section>
  );
}
