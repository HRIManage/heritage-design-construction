import Link from "next/link";
import Fact from "@/components/ui/Fact";
import { CITIES, FACTS, SITE, SOCIAL } from "@/lib/site";
import { cityHref } from "@/lib/cities";

// The towns we serve; the ones with their own page are links.
function CityList() {
  return (
    <p className="cities">
      {CITIES.map((c, i) => {
        const href = cityHref(c);
        return (
          <span key={c}>
            {i > 0 && " · "}
            {href ? <Link href={href}>{c}</Link> : c}
          </span>
        );
      })}
    </p>
  );
}

// Construction and Design share a column, each with its own heading.
const COLS = [
  {
    title: "Remodeling",
    links: [
      ["Kitchen Remodeling", "/services/remodeling-services/kitchen-remodeling"],
      ["Bathroom Remodeling", "/services/remodeling-services/bathroom-remodeling"],
      ["Whole Home Remodeling", "/services/remodeling-services/whole-home-remodeling"],
      ["Home Additions & ADU/DADU", "/services/remodeling-services/home-additions-adu"],
      ["Remodeling Packages", "/services/remodeling-services/remodeling-packages"],
    ],
  },
  {
    title: "Construction",
    links: [
      ["New Construction", "/services/construction-services/new-construction"],
      ["Commercial Construction", "/services/construction-services/commercial-construction"],
      ["Tenant Improvements", "/services/construction-services/commercial-construction/tenant-improvements-ti"],
    ],
  },
  {
    title: "Design",
    links: [["Design Services", "/services/design-services"]],
  },
  {
    title: "Company",
    links: [
      ["About Us", "/about"],
      ["Showroom", "/about/showroom"],
      ["Portfolio", "/portfolio"],
      ["FAQs", "/resources/faqs"],
      ["Financing", "/resources/financing"],
      ["Advice / Blog", "/resources/advice-blog"],
      ["Contact", "/contact"],
    ],
  },
];

export default function Footer() {
  // Set at build time; every deploy rebuilds the site.
  const year = new Date().getFullYear();
  return (
    <footer>
      <div className="wrap">
        <div className="foot">
          <div className="brand">
            <img src="/brand/heritage-logo.webp" alt="Heritage Design & Construction" />
            <dl className="foot-visit">
              <div>
                <dt>Visit</dt>
                <dd>
                  <a href={SITE.directions} target="_blank" rel="noopener">
                    {SITE.street}
                    <br />
                    {SITE.city}, {SITE.region} {SITE.zip}
                  </a>
                </dd>
              </div>
              <div>
                <dt>Hours</dt>
                <dd>Mon–Fri 9:00–5:30<br />Saturday by appointment</dd>
              </div>
              <div>
                <dt>Call</dt>
                <dd><a href={SITE.tel}>{SITE.phone}</a></dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>{SITE.email ? <a href={`mailto:${SITE.email}`}>{SITE.email}</a> : <span className="tbd">[Email]</span>}</dd>
              </div>
              <div>
                <dt>Follow</dt>
                <dd className="foot-social">
                  {SOCIAL.map((x, i) => (
                    <span key={x.href}>
                      {i > 0 && " · "}
                      <a href={x.href} target="_blank" rel="noopener">{x.label}</a>
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
          </div>
          {[[COLS[0]], [COLS[1], COLS[2]], [COLS[3]]].map((col) => (
            <div key={col[0].title} className="foot-col">
              {col.map((c) => (
                <div key={c.title}>
                  <h2 className="foot-h">{c.title}</h2>
                  <ul>
                    {c.links.map(([label, href]) => (
                      <li key={label}>
                        <Link href={href}>{label}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
          <div className="areas-col">
            <h2 className="foot-h">
              <Link href="/about/service-areas">Service areas</Link>
            </h2>
            <CityList />
          </div>
          {/* phones: the same links folded into tap-to-open groups */}
          <div className="foot-acc">
            <details>
              <summary>Services</summary>
              <ul>
                {[...COLS[0].links, ...COLS[1].links, ...COLS[2].links].map(([label, href]) => (
                  <li key={label}><Link href={href}>{label}</Link></li>
                ))}
              </ul>
            </details>
            <details>
              <summary>Company</summary>
              <ul>
                {COLS[3].links.map(([label, href]) => (
                  <li key={label}><Link href={href}>{label}</Link></li>
                ))}
              </ul>
            </details>
            <details>
              <summary>Service areas</summary>
              <CityList />
              <Link className="foot-acc-more" href="/about/service-areas">See all service areas →</Link>
            </details>
          </div>
        </div>
        <div className="legal">
          <span className="legal-full">
            © {year} Heritage Design &amp; Construction · Family owned since 2004 · WA Contractor Lic. <Fact v={FACTS.license} /> · Insured <Fact v={FACTS.insurer} /> · <Fact v={FACTS.membership} />
          </span>
          <span>
            Sister company:{" "}
            <a href="https://www.heritagedesignctr.com" target="_blank" rel="noopener">
              <b>Heritage Design Center</b>
            </a>{" "}
            · <Link href="/privacy">Privacy</Link> · <Link href="/accessibility">Accessibility</Link>
          </span>
          <span className="legal-short">© {year} Heritage Design &amp; Construction · WA Lic. <Fact v={FACTS.license} /></span>
        </div>
      </div>
    </footer>
  );
}
