import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import Policy from "@/components/ui/Policy";
import { Tbd } from "@/components/ui/Blocks";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/privacy" },
  title: "Privacy Policy",
  description: "How Heritage Design & Construction collects, uses and protects the information you share through our website, by phone and in our showroom.",
};

const email = SITE.email ? <a href={`mailto:${SITE.email}`}>{SITE.email}</a> : <Tbd>[Email]</Tbd>;

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        compact
        eyebrow="Privacy"
        title={<>Privacy <em>policy.</em></>}
        lede="What we collect when you contact us, why, and how to ask us to change or delete it."
        crumbs={[{ label: "Privacy Policy", href: "/privacy" }]}
      />
      <Policy
        updated={<Tbd>[Date the owner approves this policy]</Tbd>}
        sections={[
          {
            h: "Who we are",
            body: (
              <p>
                {SITE.name} (&quot;we&quot;, &quot;us&quot;) is a design-build remodeling company at {SITE.street}, {SITE.city}, {SITE.region} {SITE.zip}.
                This policy covers this website and the information you give us when you request a consultation, call or visit our showroom.
              </p>
            ),
          },
          {
            h: "What we collect",
            body: (
              <ul>
                <li><strong>What you type into our forms:</strong> your name, phone number, email, city or zip code, the type of project, the best time to call and any message you write.</li>
                <li><strong>Photos you choose to upload</strong> of the space you want to remodel.</li>
                <li><strong>What you tell us by phone, email or in person</strong> while we plan and build your project.</li>
                <li><strong>Basic visit statistics:</strong> which pages are viewed, the type of device and browser, and the country or region a visit comes from. These are counted without cookies and are not used to identify you.</li>
              </ul>
            ),
          },
          {
            h: "How we use it",
            body: (
              <ul>
                <li>To reply to your request, book your consultation and prepare a design and quote.</li>
                <li>To plan, order materials for and build your project, and to support you under our warranty afterwards.</li>
                <li>To understand which pages are useful so we can improve the website.</li>
              </ul>
            ),
          },
          {
            h: "Who we share it with",
            body: (
              <>
                <p>We do not sell your information or share it for advertising.</p>
                <p>
                  We share it only with the services that help us run the business, such as our website host, the service that delivers form messages to us
                  (<Tbd>[Form service name]</Tbd>), and, when it is needed for your project, the suppliers and trade partners who work on it. If you apply for financing,
                  your application goes directly to the lender you choose.
                </p>
              </>
            ),
          },
          {
            h: "Cookies",
            body: (
              <p>
                This website does not use advertising or tracking cookies. Our visit statistics are collected without cookies. If that changes, we will update this
                policy and ask for your consent where the law requires it.
              </p>
            ),
          },
          {
            h: "How long we keep it",
            body: (
              <p>
                We keep consultation requests for as long as we need them to follow up with you. For clients, we keep project records for the life of the
                warranty and as long as the law requires for business and tax records. You can ask us to delete your information at any time.
              </p>
            ),
          },
          {
            h: "Your choices",
            body: (
              <p>
                You can ask to see, correct or delete the information we hold about you, or ask us to stop contacting you. Email {email} or call{" "}
                <a href={SITE.tel}>{SITE.phone}</a>, and we will reply within 30 days.
              </p>
            ),
          },
          {
            h: "Children",
            body: <p>This website is meant for adults planning a remodel. We do not knowingly collect information from children under 13.</p>,
          },
          {
            h: "Changes to this policy",
            body: (
              <p>
                If we change this policy, we will post the new version on this page with a new date. Questions about it are welcome: <Link href="/contact">contact us</Link>.
              </p>
            ),
          },
        ]}
      />
    </>
  );
}
