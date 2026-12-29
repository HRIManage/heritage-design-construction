import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import { Cards, Faq, Steps, Gallery, Intro } from "@/components/ui/Blocks";
import Contact from "@/components/sections/Contact";

export const metadata: Metadata = {
  alternates: { canonical: "/services/construction-services/commercial-construction" },
  title: "Commercial Construction",
  description: "Commercial build-outs for offices, retail and clinics in the South Sound, designed, supplied and built under one contract by a Lacey, WA team.",
};

const C = "/services/construction-services/commercial-construction";

export default function CommercialPage() {
  return (
    <>
      <PageHero
        eyebrow="Commercial construction"
        title={<>Commercial spaces, <em>built right.</em></>}
        image="/images/hdc-exterior.webp"
        lede="Design, materials and construction for commercial projects, from one team."
        crumbs={[
          { label: "Services", href: "/services" },
          { label: "Construction", href: "/services/construction-services" },
          { label: "Commercial", href: C },
        ]}
      >
        <Link className="btn btn-chrome" href="/contact">Discuss your project →</Link>
        <Link className="btn" href={`${C}/tenant-improvements-ti`}>Tenant improvements</Link>
      </PageHero>
      <Intro eyebrow="Commercial construction" title={<>One contract, <em>one team.</em></>}>
        <p>
          A commercial project runs on a lease date or an opening day. We keep it moving by handling the design, the materials and the construction ourselves,
          so there is one schedule, one budget and one team answering your questions.
        </p>
        <p>
          The same showroom that supplies our residential work supplies the cabinetry, counters, tile and fixtures, so finishes are chosen in person
          and ordered early.
        </p>
      </Intro>
      <Cards
        eyebrow="What we build"
        title={<>Commercial <em>capabilities.</em></>}
        cards={[
          { icon: "building", title: "Tenant improvements", text: "Build-outs for tenants, landlords and brokers.", href: `${C}/tenant-improvements-ti`, cta: "Learn about TI" },
          { icon: "store", title: "Offices, retail and clinics", text: "Interior build-outs and renovations for offices, shops, salons and medical or dental suites." },
          { icon: "layers", title: "Break rooms, restrooms and millwork", text: "Commercial kitchens, break rooms, restrooms, reception desks and cabinetry, designed and installed by our team." },
        ]}
      />
      <Steps
        eyebrow="How it works"
        title={<>Design, supply, build. <em>One team.</em></>}
        steps={[
          { title: "Walkthrough and design", text: "We walk the space with you, then plan the layout, finishes and how the space will be used." },
          { title: "Pricing and supply", text: "A clear proposal, with materials supplied through Heritage Design Center and ordered early to protect the schedule." },
          { title: "Build", text: "Construction managed and built by our own team, with one point of contact through to the final walkthrough." },
        ]}
      />
      <Gallery eyebrow="Projects" title={<>Commercial <em>work.</em></>} photos={[{ src: "/images/office-lobby-2.webp", alt: "Office lobby with slat walls, glass offices and polished concrete floors" }, { src: "/images/office-conference.webp", alt: "Glass-walled conference room with a live-edge table" }, { src: "/images/hdc-reception.webp", alt: "Reception desk with a backlit onyx front and a waiting area" }]} />
      <Faq
        title={<>Commercial <em>questions.</em></>}
        items={[
          { q: "Do you handle permits for commercial work?", a: "Yes. We prepare the permit applications and coordinate inspections with the city or county." },
          { q: "What size projects do you take on?", a: "From a single suite or restroom renovation to a full build-out. Tell us about your space and timeline, and we'll tell you honestly whether we're the right fit." },
          { q: "Can you work around our business hours?", a: "We plan the schedule with you before work starts, including when crews are on site, so the build fits how your business runs." },
        ]}
      />
      <Contact title={<>Let’s talk about <em>your space.</em></>} />
    </>
  );
}
