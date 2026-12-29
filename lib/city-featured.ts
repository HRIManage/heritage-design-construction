// Extra content for the city pages Ben wants strongest: the areas most clients come from
// (Tacoma, Olympia, University Place) and Lacey, home of the showroom.
// Anything we do not know yet stays a [placeholder].

export type Featured = {
  // Tacoma, Olympia and University Place each get their own page design; Lacey keeps the shared one plus the tour.
  design?: "tacoma" | "olympia" | "up";
  heroImg?: { src: string; alt: string };
  // Large editorial statement near the top of the page.
  statement: [string, string];
  statementText: string;
  gallery: { src: string; alt: string; label?: string }[];
  // What homeowners in this city ask us for most.
  asksTitle: [string, string];
  asks: { t: string; p: string }[];
  extraFaq: { q: string; a: string }[];
};

const GALLERY = {
  forest: { src: "/images/pf-forest.webp", alt: "A finished custom kitchen with wood cabinetry", label: "Kitchen" },
  midnight: { src: "/images/pf-midnight.webp", alt: "A dark-cabinet kitchen with stone counters", label: "Kitchen" },
  oslo: { src: "/images/pf-oslo.webp", alt: "A bathroom vanity with green tile and an arched mirror", label: "Bathroom" },
  quartz: { src: "/images/pf-quartz.webp", alt: "A kitchen with quartz counters and an island", label: "Kitchen" },
  bathview: { src: "/images/pf-bathview.webp", alt: "A remodeled bathroom with a large window", label: "Bathroom" },
  coastal: { src: "/images/pf-coastal.webp", alt: "A bright coastal-style kitchen", label: "Kitchen" },
  essential: { src: "/images/pf-essential.webp", alt: "A spa-style bathroom with a glass shower", label: "Bathroom" },
  university: { src: "/images/pf-university.webp", alt: "A remodeled kitchen with an open layout", label: "Kitchen" },
  zen: { src: "/images/bath-zen.webp", alt: "A calm, spa-style bathroom", label: "Bathroom" },
  open: { src: "/images/wh-open-plan.webp", alt: "An open-plan kitchen and living space", label: "Whole home" },
};

const DESIGN_FAQ = {
  q: "Can I see my remodel before work starts?",
  a: "Yes. Your designer plans the space and shows it to you in 3D renderings, and you choose every finish in person at our Lacey showroom before construction begins.",
};

export const FEATURED: Record<string, Featured> = {
  tacoma: {
    design: "tacoma",
    heroImg: { src: "/images/pf-quartz.webp", alt: "A kitchen with marble backsplash, quartz counters and gray cabinetry" },
    statement: ["Tacoma's best homes", "deserve a finished, considered remodel."],
    statementText:
      "From North End Craftsman homes to view properties above Ruston Way and Browns Point, Tacoma homeowners ask for more than new cabinets. They want custom storage, real stone, lighting that is planned, and details that respect the age and character of the house. We design all of it with you, show it to you in 3D, and build it with our own crew.",
    gallery: [GALLERY.forest, GALLERY.essential, GALLERY.bathview, GALLERY.open],
    asksTitle: ["What Tacoma homeowners", "ask us for."],
    asks: [
      { t: "Period character, updated", p: "Craftsman and Tudor homes get kitchens with modern function and trim, millwork and cabinet doors that suit the house." },
      { t: "Open, view-facing layouts", p: "Walls removed or reworked so the kitchen opens to the dining room or the view, with structural review planned from the start." },
      { t: "Primary suites", p: "Walk-in tiled showers, freestanding tubs and double vanities in place of a dated primary bath." },
      { t: "Whole-floor remodels", p: "Kitchen, living and dining planned together so the finishes run through the whole main floor." },
    ],
    extraFaq: [
      DESIGN_FAQ,
      { q: "Do you take on high-end, custom kitchens in Tacoma?", a: "Yes. Beyond our 10-Day Kitchen program, we design and build custom kitchens with layout changes, custom cabinetry, natural stone and planned lighting. Pricing follows a site visit and a defined scope." },
      { q: "Can I see a finished project near me in Tacoma?", a: "Our portfolio shows finished kitchens and bathrooms from around the South Sound, including projects next door in University Place. Tell us what you are planning and we will show you the work closest to it at your consultation." },
    ],
  },
  olympia: {
    design: "olympia",
    heroImg: { src: "/images/pricing-large.webp", alt: "A large kitchen with a marble waterfall island and wood cabinetry" },
    statement: ["Olympia remodels,", "designed around the house you love."],
    statementText:
      "Olympia has some of the South Sound's most distinctive homes: historic South Capitol houses, wooded lots on Cooper Point, waterfront homes toward Boston Harbor, and Eastside bungalows full of character. Our showroom is 10 minutes away, so you can meet your designer, see the materials in person and come back as often as the project needs.",
    gallery: [GALLERY.oslo, GALLERY.zen, GALLERY.essential, GALLERY.forest],
    asksTitle: ["What Olympia homeowners", "ask us for."],
    asks: [
      { t: "Historic homes, handled with care", p: "Kitchens and baths updated in older houses while keeping original trim, proportions and the feel of the home." },
      { t: "Kitchens that open to the outdoors", p: "Better light, bigger windows and layouts that connect to the deck or garden on wooded and waterfront lots." },
      { t: "Spa-style bathrooms", p: "Curbless showers, natural materials, warm lighting and storage planned into every wall." },
      { t: "Room to grow", p: "Additions and ADU/DADUs on larger lots, for family, guests or a home office." },
    ],
    extraFaq: [
      DESIGN_FAQ,
      { q: "Do you remodel historic homes in Olympia?", a: "Yes. Older Olympia homes often need extra planning around original trim, wiring and plumbing. We assess those in the first consultation and design the remodel to suit the house." },
      { q: "Can I see a finished project near me in Olympia?", a: "Yes, our portfolio includes a finished Olympia kitchen, along with other kitchens and bathrooms from around the South Sound. At your consultation we can walk you through the projects closest to what you have in mind." },
    ],
  },
  "university-place": {
    design: "up",
    heroImg: { src: "/images/kitchens.webp", alt: "A finished kitchen with an island and open living space" },
    statement: ["University Place homes,", "finished to the standard of the view."],
    statementText:
      "Near Chambers Bay, Day Island and Sunset Beach, homes come with premium locations and high expectations. University Place clients ask for calm, refined kitchens, durable natural surfaces, bathrooms that feel like a retreat, and a team that shows them every detail before work begins. That is how we work.",
    gallery: [GALLERY.university, GALLERY.bathview, GALLERY.midnight, GALLERY.essential],
    asksTitle: ["What University Place homeowners", "ask us for."],
    asks: [
      { t: "Kitchens that frame the view", p: "Layouts reworked so the work zone, island and seating face the water or the course, not the wall." },
      { t: "Quiet, refined finishes", p: "Simple lines, slab counters, integrated appliances and storage that keeps the counters clear." },
      { t: "A retreat-style primary bath", p: "Large-format tile, a walk-in shower, a freestanding tub and lighting planned for morning and night." },
      { t: "Moving past builder-grade", p: "Original builder kitchens and baths rebuilt with custom cabinetry and better materials throughout." },
    ],
    extraFaq: [
      DESIGN_FAQ,
      { q: "Do you take on luxury kitchen and bath remodels in University Place?", a: "Yes. We design and build custom kitchens and primary suites with custom cabinetry, natural stone and planned lighting. Pricing follows a site visit and a defined scope." },
      { q: "Can I see a finished project near me in University Place?", a: "Yes. Our portfolio includes a University Place kitchen, and the bathroom before-and-after on our homepage is a University Place home too. We can walk you through both at your consultation." },
    ],
  },
  lacey: {
    statement: ["The showroom is in Lacey.", "So is the team that builds your remodel."],
    statementText:
      "Lacey is home. Our designers and our showroom are right here on Martin Way, so you can stop in after work, come back as often as you need while you decide, and meet the team building your project before work begins.",
    gallery: [GALLERY.quartz, GALLERY.zen, GALLERY.forest, GALLERY.oslo, GALLERY.bathview, GALLERY.midnight],
    asksTitle: ["What Lacey homeowners", "ask us for."],
    asks: [
      { t: "A kitchen in 10 business days", p: "Same-layout kitchens through our 10-Day Kitchen program, designed and staged before day one." },
      { t: "Bathrooms without the long wait", p: "Tub-to-shower conversions and new surrounds through Fast Bath, in as little as 3 days." },
      { t: "Updating newer homes", p: "Builder-grade kitchens and baths in Hawks Prairie and Jubilee rebuilt with better cabinets, counters and lighting." },
      { t: "Help choosing", p: "Time with a designer in the showroom to narrow down cabinets, stone, tile and hardware." },
    ],
    extraFaq: [
      DESIGN_FAQ,
      { q: "Can I visit the showroom without an appointment?", a: "The showroom is open Monday to Friday, 9:00 to 5:30, and on Saturday by appointment. If you would like to sit down with a designer, book a consultation first so someone is set aside for you." },
    ],
  },
};

// Stops on the Lacey showroom walk-through.
export const TOUR = [
  { t: "Front desk", p: "Come in, grab a seat and get settled. Your designer meets you here before the walk-through.", src: "/images/hdc-reception.webp", alt: "The Heritage Design Center front desk and waiting chairs" },
  { t: "Kitchen displays", p: "Full kitchens set up so you can open drawers, feel the door finishes and see cabinet lines at real size.", src: "/images/hdc-showroom-floor.webp", alt: "Full kitchen displays and a waterfall island on the showroom floor" },
  { t: "Cabinet lines", p: "Full Showplace and Lectus displays in painted, stained and wood finishes, so you can open drawers and compare door styles at real size.", src: "/images/sr-lectus.webp", alt: "A Lectus kitchen display in sage green and dark wood" },
  { t: "Bath & shower", p: "Walk-in showers, vanities and fixtures set up as finished rooms, in brass, black and chrome.", src: "/images/sr-showers.webp", alt: "Two walk-in shower displays in brass and matte black" },
  { t: "Tile & stone", p: "Quartz and stone slabs, tile and surfaces to pair with your cabinets before anything is ordered.", src: "/images/sr-slab-tub.webp", alt: "Quartz slab samples beside a tub and shower display" },
  { t: "Design room", p: "Sit down with your designer, review the 3D renderings on the big screen and finalize every selection.", src: "/images/office-conference.webp", alt: "The design meeting room with a live-edge table and wall screen" },
  { t: "Consultation", p: "Start here: talk through your home, your budget and the way you want the room to work.", src: "/images/sr-consult.webp", alt: "A design consultation in the showroom" },
];
