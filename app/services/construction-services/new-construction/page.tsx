import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import { Cards, Faq, Steps, Gallery, Intro } from "@/components/ui/Blocks";
import Contact from "@/components/sections/Contact";

export const metadata: Metadata = {
  alternates: { canonical: "/services/construction-services/new-construction" },
  title: "New Construction",
  description: "Custom homes, ADUs and builder interiors in the South Sound, designed, supplied and built by one Lacey, WA team with every finish chosen in our showroom.",
};

export default function NewConstructionPage() {
  return (
    <>
      <PageHero
        eyebrow="New construction"
        title={<>Built new, <em>built right.</em></>}
        image="/images/wh-kitchen.webp"
        lede="New builds designed, supplied and built by one team, with every finish chosen in our Lacey showroom."
        crumbs={[
          { label: "Services", href: "/services" },
          { label: "Construction", href: "/services/construction-services" },
          { label: "New Construction", href: "/services/construction-services/new-construction" },
        ]}
      >
        <Link className="btn btn-chrome" href="/contact">Discuss your project →</Link>
      </PageHero>
      <Intro eyebrow="New construction" title={<>A new build, <em>planned as one.</em></>}>
        <p>
          Most new builds pass through several hands: a designer, a builder, a supplier for cabinets, another for tile and stone. Each hand-off is a chance for
          something to get lost. With us, the same team designs the interiors, supplies every finish from Heritage Design Center and builds the project.
        </p>
        <p>
          You choose cabinetry, counters, tile, fixtures and hardware in person at our Lacey showroom, with a designer beside you, so what goes into the
          house is exactly what you picked.
        </p>
      </Intro>
      <Cards
        eyebrow="What we build"
        title={<>New construction <em>projects.</em></>}
        cards={[
          { icon: "home", title: "Custom homes", text: "New homes with kitchens, baths and finishes designed around how you live, and built by the same team that designed them." },
          { icon: "key", title: "ADUs and DADUs", text: "Detached and attached accessory dwellings for family, guests or rental income, from layout to finished interiors.", href: "/services/remodeling-services/home-additions-adu", cta: "About ADUs" },
          { icon: "building", title: "Builder and developer interiors", text: "Cabinetry, counters and finish packages for builders and developers, supplied from our showroom and installed by our team." },
        ]}
      />
      <Steps
        eyebrow="How it works"
        title={<>Design, supply, build. <em>One team.</em></>}
        steps={[
          { title: "Plan and design", text: "We review your lot or plans, then design the layout, kitchens, baths and finishes with you." },
          { title: "Choose and supply", text: "Cabinetry, counters, tile, fixtures and hardware chosen in our Lacey showroom and supplied by Heritage Design Center." },
          { title: "Build", text: "Construction managed and built by our own team, with one point of contact from start to finish." },
        ]}
      />
      <Gallery eyebrow="Projects" title={<>New <em>builds.</em></>} photos={[{ src: "/images/hdc-building.webp", alt: "The Lacey building our team built from the ground up" }, { src: "/images/office-lobby-2.webp", alt: "Inside the same building: a lobby with slat walls, glass offices and polished concrete" }, { src: "/images/hdc-showroom-floor.webp", alt: "The showroom floor inside the building our team built" }]} />
      <Faq
        title={<>New construction <em>questions.</em></>}
        items={[
          { q: "Do you build on my lot?", a: "Yes. Tell us about your lot and what you want to build, and we'll walk you through the next steps at a consultation." },
          { q: "Do you handle permits and inspections?", a: "Yes. We prepare the permit applications and work with the city or county through final inspection." },
          { q: "Can I just use your showroom for selections on a new build?", a: "Yes. Builders, developers and homeowners working with another builder can select and order cabinetry, counters, tile, fixtures and hardware through Heritage Design Center." },
          { q: "Where do you build?", a: "Across the South Sound, including Thurston, Pierce, south King, Lewis and Mason counties." },
        ]}
      />
      <Contact title={<>Let’s talk about <em>your build.</em></>} />
    </>
  );
}
