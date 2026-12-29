import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import ContactForm from "@/components/ContactForm";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/contact/schedule-consultation" },
  title: "Schedule a Consultation",
  description: "Set up a consultation with Heritage Design & Construction, in your home or at our Lacey showroom.",
};

export default function SchedulePage() {
  return (
    <>
      <PageHero
        eyebrow="Schedule a consultation"
        title={<>Pick a time <em>that works.</em></>}
        image="/images/office-conference.webp"
        lede={SITE.schedulerUrl ? "Choose a time for your consultation, in your home or at our Lacey showroom." : "Tell us when to call and where you would like to meet, in your home or at our Lacey showroom, and we will set a time with you."}
        crumbs={[{ label: "Contact", href: "/contact" }, { label: "Schedule", href: "/contact/schedule-consultation" }]}
      >
        <a className="btn btn-chrome" href={SITE.tel}>Call {SITE.phone}</a>
        {SITE.schedulerUrl && <Link className="btn" href="/contact/consultation-request">Send a request instead</Link>}
      </PageHero>
      <section className="band bg-off on-light">
        {SITE.schedulerUrl ? (
          <div className="wrap">
            <iframe src={SITE.schedulerUrl} title="Online scheduling" style={{ width: "100%", minHeight: 720, border: 0 }} />
          </div>
        ) : (
          <div className="wrap" style={{ maxWidth: 860 }}>
            <ContactForm />
          </div>
        )}
      </section>
    </>
  );
}
