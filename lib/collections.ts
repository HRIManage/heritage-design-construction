// Showroom collections: one entry per category on display at Heritage Design Center. Used by the showroom page
// (photo strip + brand list) and the design services page (photo strip). Brands and links come from
// heritagedesignctr.com/collections; photos are the sister site's showroom shots without its logo or signage.
export type Collection = {
  id: string;
  t: string;
  p: string;
  img: string;
  alt: string;
  brands: { n: string; d: string; url: string }[];
  note?: string;
};

export const COLLECTIONS: Collection[] = [
  {
    id: "cabinetry",
    t: "Cabinetry",
    p: "Four cabinet lines, each at a different price point and lead time.",
    img: "/images/sc-door-samples.webp",
    alt: "Cabinet door samples in wood stains and painted colors on a showroom display",
    brands: [
      { n: "KCD Cabinetry", d: "Stock to semi-custom", url: "https://www.kcdus.com/" },
      { n: "Lectus Cabinetry", d: "Semi-custom, fast lead times", url: "https://www.lectuscabinets.com/" },
      { n: "Merit Cabinetry", d: "Custom and fully custom", url: "https://www.merit-kitchens.com/custom-kitchen-cabinetry/" },
      { n: "Showplace Cabinetry", d: "Premium custom", url: "https://showplacecabinetry.com/" },
    ],
  },
  {
    id: "countertops",
    t: "Countertops",
    p: "Engineered quartz, natural stone and wood, all at full scale.",
    img: "/images/sc-quartz-samples.webp",
    alt: "Racks of quartz countertop samples in the showroom",
    brands: [
      { n: "MSI Surfaces", d: "Quartz, marble, quartzite and granite", url: "https://www.msisurfaces.com/" },
      { n: "Cambria", d: "American-made quartz", url: "https://www.cambriausa.com/" },
      { n: "Caesarstone", d: "Premium quartz, 40+ colors", url: "https://www.caesarstoneus.com" },
      { n: "Vicostone", d: "Engineered quartz with a natural look", url: "https://us.vicostone.com/" },
      { n: "J. Aaron Wood Countertops", d: "Custom butcher block and hardwood", url: "https://www.jaaronwoodcountertops.com/" },
    ],
  },
  {
    id: "tile",
    t: "Tile & stone",
    p: "Floor, wall and backsplash tile alongside natural stone.",
    img: "/images/sc-tile-flooring.webp",
    alt: "Tile and flooring sample displays on the showroom floor",
    brands: [{ n: "MSI Surfaces", d: "Ceramic, porcelain, natural stone and mosaic", url: "https://www.msisurfaces.com/" }],
  },
  {
    id: "flooring",
    t: "Flooring",
    p: "Wood-look flooring and sample boards to compare beside your cabinets, counters and tile.",
    img: "/images/sc-flooring.webp",
    alt: "A wood-look flooring display with sample boards",
    brands: [],
    note: "Ask a designer to walk you through the flooring options on display.",
  },
  {
    id: "hardware",
    t: "Fixtures & hardware",
    p: "Pulls, knobs and finishing details to complete the look.",
    img: "/images/sc-hardware-wall.webp",
    alt: "A wall of cabinet pulls and knobs in different finishes",
    brands: [
      { n: "Top Knobs", d: "3,000+ styles in 15+ finishes", url: "https://www.topknobs.com/" },
      { n: "Jeffrey Alexander", d: "Decorative hardware and bath accessories", url: "https://jeffrey-alexander-hardware.com/" },
    ],
  },
  {
    id: "bath",
    t: "Shower & bath",
    p: "Shower systems, freestanding tubs, vanities, surround tile, heated floors and frameless glass.",
    img: "/images/sc-shower-panels.webp",
    alt: "A marble-look shower panel display with a tub surround",
    brands: [],
    note: "Ask a designer to walk you through the shower and bath options on display.",
  },
];

// The last card in the strip: design help, which ties the collections together.
export const DESIGN_CARD = {
  t: "Design services",
  p: "Space planning and 3D renderings, then every selection made with your designer.",
  img: "/images/sc-design-review.webp",
  alt: "A designer reviewing a 3D kitchen rendering with two homeowners",
  href: "/services/design-services",
};
