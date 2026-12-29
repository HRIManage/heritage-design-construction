// Finished projects shown on the portfolio. Each is named for its type and the city it was built in;
// Cities come from the matching project photos on the old 10daykitchens.com portfolio; an empty city
// shows a [City] placeholder until the owner confirms where that project was built.
export type ProjectKind = "kitchen" | "bath" | "whole";

export const KINDS: { k: ProjectKind; label: string; name: string }[] = [
  { k: "kitchen", label: "Kitchens", name: "Kitchen Remodel" },
  { k: "bath", label: "Bathrooms", name: "Bathroom Remodel" },
  { k: "whole", label: "Whole Home Remodels", name: "Whole Home Remodel" },
];

// Where each finished-project photo was built, matched by photo to the old 10daykitchens.com portfolio.
// Every page that captions a project photo reads from here; a photo missing from this list shows [City].
export const PLACES: Record<string, string> = {
  "/images/pf-university.webp": "University Place",
  "/images/pf-midnight.webp": "South Sound",
  "/images/pf-forest.webp": "Olympia",
  "/images/pf-coastal.webp": "Steilacoom",
  "/images/ba-kitchen-after.webp": "Chehalis",
  "/images/ba-bath-after.webp": "University Place",
};
export const placeOf = (img: string) => PLACES[img] ?? "";

export const PROJECTS: { kind: ProjectKind; img: string; alt: string; city: string }[] = [
  { kind: "kitchen", img: "/images/pf-university.webp", alt: "A transitional white kitchen", city: placeOf("/images/pf-university.webp") },
  { kind: "kitchen", img: "/images/pf-midnight.webp", alt: "A navy kitchen with a quartz island", city: placeOf("/images/pf-midnight.webp") },
  { kind: "kitchen", img: "/images/pf-quartz.webp", alt: "A kitchen with a slab quartz backsplash", city: "" },
  { kind: "kitchen", img: "/images/pf-forest.webp", alt: "A contemporary kitchen with a large island", city: placeOf("/images/pf-forest.webp") },
  { kind: "kitchen", img: "/images/pf-coastal.webp", alt: "A transitional chef's kitchen", city: placeOf("/images/pf-coastal.webp") },
  { kind: "kitchen", img: "/images/pf-whistler.webp", alt: "A bright open kitchen with a long quartz island", city: "" },
  { kind: "kitchen", img: "/images/pf-honey-oak.webp", alt: "A warm oak kitchen with a waterfall quartz island", city: "" },
  { kind: "kitchen", img: "/images/pf-cherry-slab.webp", alt: "Rich wood shaker cabinets with a marble slab backsplash", city: "" },
  { kind: "kitchen", img: "/images/pf-greige-peninsula.webp", alt: "A skylit kitchen with greige cabinets and a waterfall peninsula", city: "" },
  { kind: "kitchen", img: "/images/pf-blue-beadboard.webp", alt: "An open kitchen with blue cabinetry and a long white island", city: "" },
  { kind: "kitchen", img: "/images/pf-loft-oak.webp", alt: "A loft kitchen with oak cabinets and a white brick wall", city: "" },
  { kind: "kitchen", img: "/images/pf-oak-island.webp", alt: "A light oak kitchen with a quartz waterfall island", city: "" },
  { kind: "kitchen", img: "/images/pf-white-oak-farmhouse.webp", alt: "A white oak farmhouse kitchen with open shelves", city: "" },
  { kind: "kitchen", img: "/images/pf-waterfall-island.webp", alt: "A quartz waterfall island against oak cabinetry", city: "" },
  { kind: "bath", img: "/images/pf-oslo.webp", alt: "A walk-in wet room shower with large-format tile", city: "" },
  { kind: "bath", img: "/images/pf-essential.webp", alt: "A spa-style primary bathroom", city: "" },
  { kind: "bath", img: "/images/pf-marble-bath.webp", alt: "A dark marble bathroom with a freestanding tub", city: "" },
  { kind: "bath", img: "/images/pf-bathview.webp", alt: "A bathroom with a clawfoot tub", city: "" },
  { kind: "bath", img: "/images/pf-cream-bath.webp", alt: "A cream primary bath with a freestanding tub and glass shower", city: "" },
  { kind: "bath", img: "/images/pf-warm-oak-bath.webp", alt: "A bathroom with a warm oak vanity and built-in shelving", city: "" },
  { kind: "whole", img: "/images/wh-open-plan.webp", alt: "An open kitchen and living space after a whole-home remodel", city: "" },
  { kind: "whole", img: "/images/wh-kitchen.webp", alt: "A kitchen from a whole-home remodel", city: "" },
  { kind: "whole", img: "/images/wh-bath.webp", alt: "A bathroom from a whole-home remodel", city: "" },
];
