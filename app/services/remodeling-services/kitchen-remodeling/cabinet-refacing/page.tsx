import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import { Cards, Faq, Steps, Intro, Gallery } from "@/components/ui/Blocks";
import Fact from "@/components/ui/Fact";
import { FACTS } from "@/lib/site";
import Contact from "@/components/sections/Contact";

export const metadata: Metadata = {
  alternates: { canonical: "/services/remodeling-services/kitchen-remodeling/cabinet-refacing" },
  title: "Cabinet Refacing",
  description: "Cabinet refacing in the South Sound: new doors, drawer fronts and finishes on your existing cabinet boxes, chosen in our Lacey showroom.",
};

export default function RefacingPage() {
  return (
    <>
      <PageHero
        eyebrow="Cabinet refacing"
        title={<>A new look, <em>same layout.</em></>}
        image="/images/rf-white-shaker.webp"
        lede="New doors, drawer fronts and finishes on your existing cabinet boxes, for kitchens whose layout already works."
       
        crumbs={[
          { label: "Services", href: "/services" },
          { label: "Remodeling", href: "/services/remodeling-services" },
          { label: "Kitchens", href: "/services/remodeling-services/kitchen-remodeling" },
          { label: "Cabinet Refacing", href: "/services/remodeling-services/kitchen-remodeling/cabinet-refacing" },
        ]}
      >
        <Link className="btn btn-chrome" href="/contact">Ask about refacing →</Link>
      </PageHero>
      <Cards
        eyebrow="What's included"
        title={<>Refresh what <em>you have.</em></>}
        cards={[
          { icon: "layers", title: "New doors", text: "Choose a new door style and finish." },
          { icon: "grid", title: "New drawer fronts", text: "Matching fronts across every drawer." },
          { icon: "key", title: "New finishes & hardware", text: "Colors and pulls selected in our showroom." },
        ]}
      />
      <Steps
        eyebrow="How it works"
        title={<>Simple <em>from start to finish.</em></>}
        steps={[
          { title: "Consultation", text: "We check your cabinet boxes and layout." },
          { title: "Selections", text: "Pick door styles, finishes and hardware at Heritage Design Center." },
          { title: "Installation", text: "Our team installs your new doors and fronts." },
        ]}
      />
      <Intro eyebrow="Investment" title={<>Refacing <em>pricing.</em></>} bg="paper">
        <p>What refacing costs depends on the size of your kitchen, the number of doors and drawers, and the door style and finish you choose. We check your cabinets, talk through your selections and give you a clear quote before any work begins.</p>
        <p>Refacing pricing: <Fact v={FACTS.refacingPrice} />.</p>
      </Intro>
      <Gallery eyebrow="Before & after" title={<>Refaced <em>kitchens.</em></>} photos={[{ src: "/images/rf-before.webp", alt: "A kitchen with dated wood cabinets before" }, { src: "/images/rf-after.webp", alt: "The same kitchen with white cabinet fronts after" }, { src: "/images/rf-white-shaker.webp", alt: "A kitchen with white shaker cabinet doors" }]} />
      <Faq
        title={<>Refacing <em>questions.</em></>}
        items={[
          { q: "Is my kitchen a good fit for refacing?", a: "Refacing suits kitchens whose cabinet boxes are solid and whose layout already works. If you want to move things around, a custom remodel or the 10-Day Kitchen Program may fit better." },
          { q: "Can I change my countertops at the same time?", a: "[Answer to confirm.]" },
        ]}
      />
      <Contact title={<>New-look cabinets, <em>same great bones.</em></>} />
    </>
  );
}
