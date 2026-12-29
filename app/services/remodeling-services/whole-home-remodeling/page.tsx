import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import { Cards, Faq, Steps, Gallery, Intro } from "@/components/ui/Blocks";
import Contact from "@/components/sections/Contact";

export const metadata: Metadata = {
  alternates: { canonical: "/services/remodeling-services/whole-home-remodeling" },
  title: "Whole-Home Remodeling",
  description: "Whole-home remodeling in the South Sound: layout, flow, finishes and structure designed as one and built by one Lacey, WA team.",
};

export default function WholeHomePage() {
  return (
    <>
      <PageHero
        eyebrow="Whole-home remodeling"
        title={<>One vision, <em>every room.</em></>}
        image="/images/wh-open-plan.webp"
        lede="When a kitchen is only the start, we plan the whole home together: layout, flow, finishes and structure, designed as one and built by one team."
        crumbs={[
          { label: "Services", href: "/services" },
          { label: "Remodeling", href: "/services/remodeling-services" },
          { label: "Whole Home", href: "/services/remodeling-services/whole-home-remodeling" },
        ]}
      >
        <Link className="btn btn-chrome" href="/contact">Plan your remodel →</Link>
      </PageHero>
      <Cards
        eyebrow="What we handle"
        title={<>The whole house, <em>planned together.</em></>}
        cards={[
          { icon: "home", title: "Open layouts", text: "Walls, flow and structural changes planned from the start." },
          { icon: "layers", title: "Kitchens, baths & living spaces", text: "Every room designed as part of one plan." },
          { icon: "store", title: "Consistent finishes", text: "Selections made together in our showroom so the home feels like one." },
        ]}
      />
      <Steps
        eyebrow="The process"
        title={<>One team, <em>start to finish.</em></>}
        steps={[
          { title: "Design", text: "Space planning and 3D renderings for the whole home." },
          { title: "Select", text: "Every finish chosen at Heritage Design Center." },
          { title: "Build", text: "One project manager from design to final walkthrough." },
        ]}
      />
      <Gallery eyebrow="Projects" title={<>Whole-home <em>transformations.</em></>} photos={[{ src: "/images/wh-open-plan.webp", alt: "An open kitchen and living space" }, { src: "/images/wh-kitchen.webp", alt: "A navy and white kitchen with a large island" }, { src: "/images/wh-bath.webp", alt: "A spa-style primary bathroom" }]} />
      <Intro eyebrow="Investment" title={<>Planning <em>your budget.</em></>}>
        <p>Every whole-home project is priced for the house in front of us. We measure the space, agree on which rooms and structural changes are included, and choose materials with you, so the quote reflects a defined scope.</p>
        <p>If you are working to a budget, tell us early. It helps us show you where to spend and what could wait for a later phase. See our <Link href="/resources/financing">financing options</Link> too.</p>
      </Intro>
      <Faq
        title={<>Whole-home <em>questions.</em></>}
        items={[
          { q: "Can I live at home during a whole-home remodel?", a: "It depends on the scope. If the kitchen and bathrooms will be out of use at the same time, plan to stay elsewhere for part of the work. If the project can be done in stages, staying home may be possible. We talk it through with you before construction starts." },
          { q: "How long does a whole-home remodel take?", a: "[Typical timeline to confirm.]" },
        ]}
      />
      <Contact title={<>Love where you live, <em>all over again.</em></>} />
    </>
  );
}
