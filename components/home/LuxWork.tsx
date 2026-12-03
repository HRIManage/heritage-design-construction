import Image from "next/image";
import { BA_PROJECTS } from "@/lib/home";
import BeforeAfter from "@/components/ui/BeforeAfter";

// Homepage work: the kitchen and bath before/after pair, then a five-photo mosaic of finished projects in the
// sister site's "Projects we're proud of" layout (photos wipe open as they scroll in), and a closing call to action.
const MOSAIC = [
  { img: "/images/pf-university.webp", t: "Kitchen remodel", city: "University Place", tag: "Kitchen", alt: "A transitional white kitchen" },
  { img: "/images/pf-essential.webp", t: "Bathroom remodel", city: "[City]", tag: "Bath", alt: "A spa-style primary bathroom" },
  { img: "/images/pf-forest.webp", t: "Kitchen remodel", city: "Olympia", tag: "Kitchen", alt: "A contemporary kitchen with a large island" },
  { img: "/images/pf-coastal.webp", t: "Kitchen remodel", city: "Steilacoom", tag: "Kitchen", alt: "A transitional chef's kitchen" },
  { img: "/images/wh-open-plan.webp", t: "Whole home remodel", city: "[City]", tag: "Whole home", alt: "An open kitchen and living space after a whole-home remodel" },
];

export default function LuxWork() {
  return (
    <section className="lxw" id="portfolio">
      <div className="lx-wrap">
        <header className="lxw-head lx-rv">
          <div className="eyebrow lead">Recent transformations</div>
          <h2 className="h2">Before, <em>and after.</em></h2>
          <p><span className="ba-hint-fine">Move across each photo to see what changed.</span><span className="ba-hint-touch">Drag the line on each photo to see what changed.</span></p>
        </header>
        <div className="lxw-pair">
          {BA_PROJECTS.map((p, i) => (
            <figure key={p.t} className="lx-rv">
              <BeforeAfter before={p.before} after={p.after} beforeAlt={p.beforeAlt} afterAlt={p.afterAlt} sizes="(max-width: 860px) 100vw, 50vw" />
              <figcaption>
                <span className="lxw-n">{String(i + 1).padStart(2, "0")}</span>
                <span><b>{p.t}</b><small>{p.p}</small></span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="lxw-proud">
          <div className="lxw-proud-head lx-rv">
            <div>
              <div className="eyebrow">Our work</div>
              <h3>Projects we&rsquo;re <em>proud of.</em></h3>
            </div>
            <a className="link" href="/portfolio">View the full portfolio →</a>
          </div>
          <div className="lxw-grid">
            {MOSAIC.map((m, i) => (
              <a key={m.img} href="/portfolio" className={`lxw-card lx-clip p${i}`} aria-label={`${m.t}, ${m.city}: view the portfolio`}>
                <Image src={m.img} alt={m.alt} fill sizes={i === 0 ? "(max-width: 860px) 100vw, 40vw" : "(max-width: 860px) 50vw, 25vw"} />
                <span className="lxw-cap">
                  <span>
                    <span className="lxw-tag">{m.tag}</span>
                    <span className="lxw-t">{m.t}</span>
                    <span className="lxw-city">{m.city}</span>
                  </span>
                  <span className="lxw-arrow" aria-hidden="true">→</span>
                </span>
              </a>
            ))}
          </div>
          <div className="lxw-cta lx-rv">
            <p>Ready to start <em>your own project?</em></p>
            <a className="btn btn-chrome" href="/contact">Book a consultation →</a>
          </div>
        </div>
      </div>
    </section>
  );
}
