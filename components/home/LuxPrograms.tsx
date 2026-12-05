import Image from "next/image";
import { PROGRAMS } from "@/components/sections/Programs";

// The two fixed-schedule programs as the sister site's side-by-side audience cards: a wide photo with a label and
// the big day count, then the copy, the facts as ticks and one button. One card light, one dark.
export default function LuxPrograms() {
  return (
    <section className="lxp on-light" id="programs">
      <div className="lx-wrap">
        <div className="lxp-head lx-rv">
          <div>
            <div className="eyebrow">Signature programs</div>
            <h2 className="h2">Fast, <em>without cutting corners.</em></h2>
          </div>
          <p>Two programs with a fixed schedule: everything designed and staged before work begins.</p>
        </div>
        <div className="lxp-grid">
          {PROGRAMS.map((g) => (
            <a key={g.href} href={g.href} className={`lxp-card lx-rv ${g.dark ? "is-dark" : "is-light"}`}>
              <span className="lxp-photo">
                <Image src={g.img} alt={g.alt} fill sizes="(max-width: 860px) 100vw, 50vw" />
                <span className="lxp-kicker">{g.eyebrow}</span>
                <span className="lxp-num"><b>{g.n}</b><small>{g.unit}</small></span>
              </span>
              <span className="lxp-body">
                <span className="lxp-t">{g.t}</span>
                <span className="lxp-p">{g.p}</span>
                <span className="lxp-list">
                  {g.facts.map((f) => <span key={f}><i aria-hidden="true">✓</i>{f}</span>)}
                </span>
                <span className={`btn ${g.dark ? "btn-chrome" : "btn-ink"} lxp-btn`}>Explore the program →</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
