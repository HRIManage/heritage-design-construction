import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import { Cards, Faq, Steps, Gallery } from "@/components/ui/Blocks";
import Contact from "@/components/sections/Contact";

export const metadata: Metadata = {
  alternates: { canonical: "/services/construction-services/commercial-construction/tenant-improvements-ti" },
  title: "Tenant Improvements (TI)",
  description: "Tenant improvements in the South Sound for tenants, landlords and brokers, designed, supplied and built by one Lacey, WA team.",
};

export default function TiPage() {
  return (
    <>
      <PageHero
        eyebrow="Tenant improvements"
        title={<>Spaces ready <em>for business.</em></>}
        image="/images/office-conference.webp"
        lede="Tenant improvement build-outs for tenants, landlords and brokers, with design, materials and construction under one roof."
        crumbs={[
          { label: "Services", href: "/services" },
          { label: "Construction", href: "/services/construction-services" },
          { label: "Commercial", href: "/services/construction-services/commercial-construction" },
          { label: "Tenant Improvements", href: "/services/construction-services/commercial-construction/tenant-improvements-ti" },
        ]}
      >
        <Link className="btn btn-chrome" href="/contact">Discuss your TI project →</Link>
      </PageHero>
      <Cards
        eyebrow="Who we work with"
        title={<>Built for <em>everyone at the table.</em></>}
        cards={[
          { icon: "key", title: "Tenants", text: "A space that fits how your business works, designed and built under one contract." },
          { icon: "building", title: "Landlords", text: "Build-outs that make your space ready to lease and ready to move in." },
          { icon: "chat", title: "Brokers", text: "A single design-build partner to bring into your clients' deals." },
        ]}
      />
      <Steps
        eyebrow="How a TI project runs"
        title={<>Clear steps, <em>one team.</em></>}
        steps={[
          { title: "Walkthrough & design", text: "We review the space and plan the build-out." },
          { title: "Pricing & selections", text: "A clear, itemized proposal. Finishes are chosen with a designer at Heritage Design Center and ordered early." },
          { title: "Build-out", text: "Our team builds the space on the schedule agreed before work starts, through to the final walkthrough." },
        ]}
      />
      <Gallery eyebrow="Projects" title={<>Recent <em>build-outs.</em></>} photos={[{ src: "/images/office-lobby.webp", alt: "A finished office suite lounge with slat walls and polished concrete" }, { src: "/images/office-conference.webp", alt: "A glass-walled conference room in a finished build-out" }, { src: "/images/office-lobby-2.webp", alt: "A finished lobby with glass offices and polished concrete floors" }]} />
      <Faq
        title={<>TI <em>questions.</em></>}
        items={[
          { q: "Do you work directly with landlords and brokers?", a: "Yes. We work with tenants, landlords and brokers on tenant improvement projects." },
          { q: "How long does a typical build-out take?", a: "It depends on the size of the space and the permits it needs. We give you a schedule with your proposal and plan it around your lease or opening date." },
          { q: "Do you handle permits?", a: "Yes. We prepare the permit applications and coordinate inspections with the city or county." },
        ]}
      />
      <Contact title={<>Let’s talk about <em>your space.</em></>} />
    </>
  );
}
