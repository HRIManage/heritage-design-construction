import Image from "next/image";
import type { ReactNode } from "react";
import { SITE } from "@/lib/site";

// Closing call to action, the last thing on a page before the footer: a finished room in full light, with a dark
// "stone" slab set into its lower corner and running along the bottom edge. Each page passes a photo that fits its topic.
// `side` puts the slab on the side the photo can spare; `grand` is the taller homepage version. Styles: app/closing.css.
export default function Contact({
  title = <>Let’s build <em>something exceptional.</em></>,
  text = "Book a complimentary consultation, in your home or at our Lacey showroom.",
  photo,
  side = "left",
  grand = false,
}: {
  title?: ReactNode;
  text?: string;
  photo: { src: string; alt: string; focus?: string };
  side?: "left" | "right";
  grand?: boolean;
}) {
  return (
    <section className={`cl cl-${side}${grand ? " cl-grand" : ""}`} id="contact">
      <div className="cl-photo">
        <Image src={photo.src} alt={photo.alt} fill sizes="100vw" style={{ objectPosition: photo.focus }} />
      </div>
      <div className="cl-slab">
        <h2>{title}</h2>
        <p className="cl-text">{text}</p>
        <div className="cl-act">
          <a className="btn btn-chrome" href="/contact">Book a consultation</a>
          <a className="cl-call" href={SITE.tel}>or call {SITE.phone}</a>
        </div>
        <p className="cl-note">There’s no obligation, and our work carries a 5-year warranty.</p>
      </div>
      <dl className="cl-bar">
        <div><dt>Showroom</dt><dd><a href={SITE.directions} target="_blank" rel="noopener">{SITE.street}<br />{SITE.city}, {SITE.region} {SITE.zip}</a></dd></div>
        <div><dt>Hours</dt><dd>Mon–Fri 9:00–5:30<br />Saturday by appointment</dd></div>
        <div><dt>Email</dt><dd><a href={`mailto:${SITE.email}`}>{SITE.email}</a></dd></div>
      </dl>
    </section>
  );
}
