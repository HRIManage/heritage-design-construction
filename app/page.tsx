import type { Metadata } from "next";
import { TrustBand } from "@/components/sections/Hero";
import DesignBuild from "@/components/sections/DesignBuild";
import ServiceAreas from "@/components/sections/ServiceAreas";
import Contact from "@/components/sections/Contact";
import LuxHero from "@/components/home/LuxHero";
import LuxServices from "@/components/home/LuxServices";
import LuxPrograms from "@/components/home/LuxPrograms";
import LuxWork from "@/components/home/LuxWork";
import LuxWhy from "@/components/home/LuxWhy";
import LuxShowroom from "@/components/home/LuxShowroom";
import LuxMotion from "@/components/home/LuxMotion";
import "./lux-home.css";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

// Homepage sections follow the sister site's (heritagedesignctr.com) layouts and motion, in HDC's own
// silver/charcoal colors and with HDC's copy. Styles: app/lux-home.css, motion: components/home/LuxMotion.tsx.
export default function Home() {
  return (
    <div className="lx">
      <LuxHero />
      <div className="home-story">
        <TrustBand />
        <DesignBuild />
        <LuxServices />
        <LuxPrograms />
        <LuxWork />
        <LuxWhy />
        <LuxShowroom />
        <ServiceAreas />
        <Contact
          backdrop={{
            src: "/images/wh-kitchen.webp",
            alt: "A finished open kitchen with a large island",
          }}
        />
      </div>
      <LuxMotion />
    </div>
  );
}
