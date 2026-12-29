import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import "./site.css";
import "./pages.css";
import "./motion.css";
import "./editorial.css";
import "./premium.css";
import Header from "@/components/sections/Header";
import MenuSheet from "@/components/sections/MenuSheet";
import MobileBar from "@/components/MobileBar";
import Footer from "@/components/sections/Footer";
import SiteEffects from "@/components/SiteEffects";
import SmoothScroll from "@/components/SmoothScroll";
import SiteMotion from "@/components/SiteMotion";
import { Analytics } from "@vercel/analytics/next";
import JsonLd from "@/components/ui/JsonLd";
import Intro from "@/components/Intro";
import { BASE_URL, CITIES, SAME_AS, SITE } from "@/lib/site";

// Display + body pairing shared with the sister site (Heritage Design Center): Cormorant Garamond headlines, Jost text.
// The CSS variable names stay the same so every existing style picks the new faces up.
const serif = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500", "600"],
});

const manrope = Jost({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  openGraph: { type: "website", siteName: SITE.name, locale: "en_US" },
  twitter: { card: "summary_large_image" },
  title: {
    default: "Heritage Design & Construction | Remodeling in Lacey, WA",
    template: "%s | Heritage Design & Construction",
  },
  description:
    "Custom kitchens, whole-home remodeling, cabinet refacing and the 10-Day Kitchen and Fast Bath programs. Showroom at 8695 Martin Way E #101, Lacey, WA.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning className={`${serif.variable} ${manrope.variable}`}>
      <body>
        <a className="skip" href="#top">Skip to content</a>
        {/* Opening screen once per visit (components/Intro.tsx): decide before the first paint whether to show it. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{document.documentElement.classList.add(sessionStorage.getItem("hdc-intro")?"intro-skip":"intro-on")}catch(e){document.documentElement.classList.add("intro-on")}`,
          }}
        />
        <Intro />
        <Header />
        <MenuSheet />
        <main id="top">{children}</main>
        <Footer />
        <MobileBar />
        <SiteEffects />
        <SmoothScroll />
        <SiteMotion />
        {/* Vercel Web Analytics: cookie-free page counts. Does nothing until Analytics is turned on in the Vercel project. */}
        <Analytics />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "GeneralContractor",
            "@id": `${BASE_URL}/#business`,
            name: SITE.name,
            url: BASE_URL,
            logo: `${BASE_URL}/brand/heritage-logo.webp`,
            image: `${BASE_URL}/images/sr-wide.webp`,
            hasMap: SITE.directions,
            openingHoursSpecification: [
              { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "17:30" },
            ],
            ...(SAME_AS.length ? { sameAs: SAME_AS } : {}),
            telephone: "+1-360-557-3444",
            email: SITE.email,
            foundingDate: "2004",
            address: {
              "@type": "PostalAddress",
              streetAddress: SITE.street,
              addressLocality: SITE.city,
              addressRegion: SITE.region,
              postalCode: SITE.zip,
              addressCountry: "US",
            },
            areaServed: CITIES.map((c) => ({ "@type": "City", name: `${c}, WA` })),
          }}
        />
      </body>
    </html>
  );
}
