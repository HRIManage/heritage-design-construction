// Business facts and navigation shared by every page. Only facts the owner has confirmed go here.
export const SITE = {
  name: "Heritage Design & Construction",
  url: "https://[domain-to-confirm]",
  phone: "(360) 557-3444",
  tel: "tel:+13605573444",
  showroomPhone: "(360) 557-3441",
  showroomTel: "tel:+13605573441",
  // leave empty until the owner confirms it; pages show an [Email] placeholder meanwhile
  email: "",
  street: "8695 Martin Way E #101",
  city: "Lacey",
  region: "WA",
  zip: "98516",
  hours: "Mon–Fri 9:00–5:30 · Saturday by appointment",
  directions: "https://www.google.com/maps/dir/?api=1&destination=8695+Martin+Way+E+%23101+Lacey+WA+98516",
  // 3D showroom tour (for example a Matterport link). Empty until there is one; the Lacey page shows a placeholder.
  tourUrl: "",
  // Showroom video from the professional shoot (an .mp4 in /public/videos, or a YouTube/Vimeo embed link). Empty until then.
  tourVideo: "",
};

// Absolute address used for canonical links, the sitemap and share images. Set NEXT_PUBLIC_SITE_URL once the
// domain is live; on Vercel the project's production address is used until then.
export const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

// Social profiles, shown in the footer. Add Google Business Profile and Houzz here once they exist.
export const SOCIAL: { label: string; href: string }[] = [
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61596922232072" },
  { label: "Instagram", href: "https://www.instagram.com/heritagedesignconstruction/" },
];

// Profiles for the business schema (sameAs), so Google can tie them to this website.
export const SAME_AS: string[] = SOCIAL.map((s) => s.href);

export const CITIES = [
  "Olympia", "Lacey", "Tumwater", "Tacoma", "Puyallup", "Lakewood", "University Place", "Gig Harbor", "Federal Way", "Auburn",
  "Bonney Lake", "Spanaway", "Steilacoom", "Centralia", "Chehalis", "DuPont", "Graham", "Yelm", "Shelton", "Fife",
];

export type NavLink = { label: string; href: string; children?: NavLink[] };
export type NavItem = NavLink;

export const NAV: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "About Us", href: "/about" },
      { label: "Showroom", href: "/about/showroom" },
      { label: "Service Areas", href: "/about/service-areas" },
    ],
  },
  {
    label: "Services",
    href: "/services",
    children: [
      {
        label: "Remodeling",
        href: "/services/remodeling-services",
        children: [
          { label: "Kitchen Remodeling", href: "/services/remodeling-services/kitchen-remodeling" },
          { label: "Bathroom Remodeling", href: "/services/remodeling-services/bathroom-remodeling" },
          { label: "Whole Home Remodeling", href: "/services/remodeling-services/whole-home-remodeling" },
          { label: "Home Additions & ADU/DADU", href: "/services/remodeling-services/home-additions-adu" },
          // the 10-Day Kitchen, Cabinet Refacing and Fast Bath pages are reached from this one
          { label: "Remodeling Packages", href: "/services/remodeling-services/remodeling-packages" },
        ],
      },
      {
        label: "Construction",
        href: "/services/construction-services",
        children: [
          { label: "New Construction", href: "/services/construction-services/new-construction" },
          { label: "Commercial Construction", href: "/services/construction-services/commercial-construction" },
          { label: "Tenant Improvements", href: "/services/construction-services/commercial-construction/tenant-improvements-ti" },
        ],
      },
      { label: "Design", href: "/services/design-services" },
    ],
  },
  { label: "Portfolio", href: "/portfolio" },
  {
    label: "Resources",
    href: "/resources",
    children: [
      { label: "FAQs", href: "/resources/faqs" },
      { label: "Financing", href: "/resources/financing" },
      { label: "Advice / Blog", href: "/resources/advice-blog" },
    ],
  },
  { label: "Contact", href: "/contact" },
];
