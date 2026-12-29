import Image from "next/image";
import type { ReactNode } from "react";
import QuickConsultForm from "@/components/ui/QuickConsultForm";
import { SITE } from "@/lib/site";

// Closing consultation block for the program and city pages: the headline sits on a finished room, the short booking
// form is a dark slab overlapping the photo's lower edge, and the three next steps run beside it. Styles: app/closing.css.
export default function ConsultCta({
  id,
  title,
  text,
  steps,
  trust,
  program,
  photo,
}: {
  id?: string;
  title: ReactNode;
  text: string;
  steps: { t: string; p: string }[];
  trust: string;
  program: string;
  photo: { src: string; alt: string; focus?: string };
}) {
  return (
    <section className="cf" id={id}>
      <div className="cf-photo">
        <Image src={photo.src} alt={photo.alt} fill sizes="100vw" style={{ objectPosition: photo.focus }} />
      </div>
      <div className="wrap cf-grid">
        <h2>{title}</h2>
        <div className="cf-slab">
          <h3>Book your free consultation</h3>
          <p>Free, no pressure, and right in your home.</p>
          <QuickConsultForm program={program} />
          <p className="cf-alt">Prefer to talk? <a href={SITE.tel}>Call {SITE.phone}</a></p>
        </div>
        <div className="cf-copy">
          <p className="cf-lede">{text}</p>
          <ol className="cf-steps">
            {steps.map((s, i) => (
              <li key={s.t}>
                <span aria-hidden="true">{i + 1}</span>
                <div>
                  <h3>{s.t}</h3>
                  <p>{s.p}</p>
                </div>
              </li>
            ))}
          </ol>
          <ul className="cf-trust">
            {trust.split(" · ").map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
