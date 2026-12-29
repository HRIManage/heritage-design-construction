import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Policy from "@/components/ui/Policy";
import { Tbd } from "@/components/ui/Blocks";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/accessibility" },
  title: "Accessibility",
  description: "Our commitment to making the Heritage Design & Construction website usable for everyone, and how to reach us if something gets in your way.",
};

const email = SITE.email ? <a href={`mailto:${SITE.email}`}>{SITE.email}</a> : <Tbd>[Email]</Tbd>;

export default function AccessibilityPage() {
  return (
    <>
      <PageHero
        compact
        eyebrow="Accessibility"
        title={<>Accessibility <em>statement.</em></>}
        lede="We want everyone to be able to use this website, plan a project and reach our team."
        crumbs={[{ label: "Accessibility", href: "/accessibility" }]}
      />
      <Policy
        updated={<Tbd>[Date the owner approves this statement]</Tbd>}
        sections={[
          {
            h: "Our goal",
            body: (
              <p>
                We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.1 at level AA. The site is built to work with a keyboard and screen readers,
                every photo that carries information has a text description, every form field has a label, and moving effects switch off when your device is set
                to reduce motion.
              </p>
            ),
          },
          {
            h: "If something doesn't work for you",
            body: (
              <p>
                If any part of the site is hard to use, please tell us and we will help you directly and fix the problem. Call <a href={SITE.tel}>{SITE.phone}</a>{" "}
                or email {email}. Please mention the page and what got in your way.
              </p>
            ),
          },
          {
            h: "Our showroom",
            body: (
              <p>
                Our showroom is at {SITE.street}, {SITE.city}. If you need any accommodation for your visit, call us beforehand and we will arrange it, or we can meet
                you in your home instead.
              </p>
            ),
          },
        ]}
      />
    </>
  );
}
