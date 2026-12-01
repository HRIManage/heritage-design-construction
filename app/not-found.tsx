import Link from "next/link";
import { SITE } from "@/lib/site";

// Shown for any address that doesn't exist, such as an old bookmark or a typo.
export default function NotFound() {
  return (
    <section className="phero nf">
      <div className="wrap">
        <div className="eyebrow lead">Page not found</div>
        <h1>
          This page has <em>moved or doesn&apos;t exist.</em>
        </h1>
        <p className="lede">The link may be from our old website. These are the pages most people are looking for:</p>
        <ul className="nf-links">
          <li><Link href="/services/remodeling-services/kitchen-remodeling">Kitchen remodeling</Link></li>
          <li><Link href="/services/remodeling-services/bathroom-remodeling">Bathroom remodeling</Link></li>
          <li><Link href="/services/remodeling-services/remodeling-packages">10-Day Kitchen, refacing &amp; Fast Bath</Link></li>
          <li><Link href="/portfolio">Portfolio</Link></li>
          <li><Link href="/about/service-areas">Service areas</Link></li>
        </ul>
        <div className="btns">
          <Link className="btn btn-chrome" href="/">Go to the homepage</Link>
          <a className="btn" href={SITE.tel}>Call {SITE.phone}</a>
        </div>
      </div>
    </section>
  );
}
