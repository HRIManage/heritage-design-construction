import { BA_PROJECTS } from "@/lib/home";
import BeforeAfter from "@/components/ui/BeforeAfter";
import { placeOf } from "@/lib/portfolio";
import ProjectWall from "@/components/home/ProjectWall";

// Homepage work: the kitchen and bath before/after pair, then the sister site's "Projects we're proud of" photo wall
// (components/home/ProjectWall.tsx), and a closing call to action.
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
                <span><b>{p.t}{placeOf(p.after) && ` – ${placeOf(p.after)}`}</b><small>{p.p}</small></span>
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
        </div>
      </div>
      <ProjectWall />
      <div className="lx-wrap">
        <div className="lxw-cta lx-rv">
          <p>Ready to start <em>your own project?</em></p>
          <a className="btn btn-chrome" href="/contact">Book a consultation →</a>
        </div>
      </div>
    </section>
  );
}
