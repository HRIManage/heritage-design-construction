import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import ProjectGallery from "@/components/sections/ProjectGallery";
import Stories from "@/components/sections/Stories";
import Contact from "@/components/sections/Contact";

export const metadata: Metadata = {
  alternates: { canonical: "/portfolio" },
  title: "Portfolio | Kitchens, Bathrooms & Whole Home Remodels",
  description: "Kitchens, bathrooms and whole-home remodels designed and built by Heritage Design & Construction across the South Sound.",
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title={<>Spaces we&apos;ve <em>designed and built.</em></>}
        image="/images/pf-oslo.webp"
        lede="Kitchens, bathrooms and whole-home remodels from our team across the South Sound. Pick a category to see its projects."
       
        crumbs={[{ label: "Portfolio", href: "/portfolio" }]}
      >
        <Link className="btn btn-chrome" href="/contact">Start your project →</Link>
      </PageHero>
      <ProjectGallery />
      <Stories />
      <Contact title={<>Like what you see? <em>Let’s build yours.</em></>} photo={{ src: "/images/pf-whistler.webp", alt: "White kitchen with glass-front cabinets and a wood-topped island" }} side="right" />
    </>
  );
}
