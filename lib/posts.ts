// Advice articles, shown at /resources/advice-blog and /resources/advice-blog/[slug].
// Business facts in here (programs, prices, showroom) match what the rest of the site says; everything else is general advice.
export type Post = {
  slug: string;
  topic: string;
  title: string;
  summary: string;
  img: string;
  alt: string;
  sections: { h: string; p?: string[]; list?: string[] }[];
  // The page on this site to read next.
  next: { label: string; href: string };
};

const R = "/services/remodeling-services";

export const POSTS: Post[] = [
  {
    slug: "how-to-choose-a-kitchen-countertop",
    topic: "Kitchens",
    title: "How to choose a kitchen countertop",
    summary: "Quartz, granite, marble or wood: how each one lives day to day, and what to check before you pick a slab.",
    img: "/images/sc-walnut-detail.webp",
    alt: "Walnut cabinetry with a quartz countertop",
    sections: [
      { h: "Start with how you cook", p: ["The right counter depends less on the trend and more on what happens on it. A family that cooks every night, spills coffee and forgets to wipe up needs something different from a household that mostly entertains. Before you look at colors, think about heat, stains, scratches and how much upkeep you will really do."] },
      {
        h: "The main materials, in plain terms",
        list: [
          "Quartz is an engineered stone. It is not porous, so it never needs sealing and it resists stains well. It can be damaged by high heat, so always use a trivet. It is the material we recommend most often.",
          "Granite is a natural stone, and every slab is different. It handles heat and scratches well but usually needs to be sealed from time to time.",
          "Marble is beautiful and soft-looking, and it marks. Lemon juice, wine and vinegar can etch the surface. Many people love that aged look; if you don't, choose a marble-look quartz.",
          "Wood is warm to look at and to touch. It works well on an island or a baking area, and it needs regular oiling and care around the sink.",
        ],
      },
      { h: "Look at more than a small sample", p: ["Pattern is hard to judge from a small square. Look at the largest piece you can and lay it next to your cabinet door and flooring. Check it in daylight and under warm bulbs. If your stone has strong veining, ask where the seams will fall and how the pattern will run across them."] },
      { h: "Decide the details early", p: ["Edge shape, thickness, overhang and backsplash all change the look and the price. So does the sink: an undermount sink needs a solid material around the cutout. Settle these before the counters are measured, since changes after that can delay the job."] },
      { h: "See them side by side", p: ["You can compare quartz, natural stone and wood at full scale in our showroom at 8695 Martin Way E #101 in Lacey, next to the cabinets and tile they will live with."] },
    ],
    next: { label: "Visit the showroom", href: "/about/showroom" },
  },
  {
    slug: "tub-to-shower-conversion-what-to-decide-first",
    topic: "Bathrooms",
    title: "Tub to shower: what to decide first",
    summary: "Five decisions that shape a tub-to-shower conversion, from keeping a tub in the house to the height of the curb.",
    img: "/images/sc-tile-blue.webp",
    alt: "Blue vertical wall tile behind a vanity",
    sections: [
      { h: "Do you still need a tub?", p: ["If this is the only tub in the house, think about who will live there next. Families with small children often look for one. If you have a second bathroom with a tub, or you never use the one you have, a walk-in shower is usually the better use of the space."] },
      { h: "Curb, low threshold or curbless", p: ["A standard curb is the simplest to build. A low threshold is easier to step over. A curbless shower has no step at all, which looks clean and works well for anyone with limited mobility, but the floor has to be sloped and sometimes lowered to make it drain. That is more work, so decide it at the start."] },
      { h: "Tile or wall panels", p: ["Tile gives you the most design choice and needs its grout cleaned and maintained. Large wall panels have few or no grout lines, go in faster and wipe clean. Neither is better for everyone. What matters most is the waterproofing behind them."] },
      { h: "Glass, or no glass", p: ["A frameless panel keeps a small bathroom feeling open. A sliding door saves space where a swinging door would hit the vanity. If you leave part of the shower open, plan where the water will go."] },
      { h: "The small things you use every day", list: ["Put the valve where you can turn it on without standing under the water.", "Plan a niche or shelf so bottles stay off the floor.", "Add blocking in the wall now if you may want grab bars later.", "Include a bench or a foot ledge if you have room.", "Check that the exhaust fan is sized for the room."] },
      { h: "Quick upgrade or custom remodel?", p: ["If the layout stays the same, our Fast Bath program covers tub-to-shower conversions in about three days. If you want to move plumbing, change walls or build a curbless shower, a custom remodel is the right path."] },
    ],
    next: { label: "Explore Fast Bath", href: `${R}/bathroom-remodeling/fast-bath-program` },
  },
  {
    slug: "what-to-bring-to-your-first-showroom-visit",
    topic: "Design",
    title: "What to bring to your first showroom visit",
    summary: "A short list that makes your first design meeting far more useful, and the questions worth asking while you are there.",
    img: "/images/sc-door-hardware.webp",
    alt: "Cabinet door samples with brass and black hardware",
    sections: [
      { h: "Rough measurements are enough", p: ["You don't need a drawing. Measure the length of each wall, the ceiling height, and the width of windows and doors, and note where the sink, range and refrigerator sit. We measure properly later. These numbers just help the first conversation be about your room instead of rooms in general."] },
      { h: "Photos of the whole room", p: ["Stand in each corner and take a wide photo. Then take a few of what bothers you: the drawer that hits the oven, the dark corner, the counter with nowhere to land groceries. Problems are more useful to a designer than inspiration pictures."] },
      { h: "Things that are staying", p: ["Bring a sample or a clear photo of anything you plan to keep, such as flooring, a favorite light or the paint in the next room. If you are buying appliances, bring the model numbers. Cabinets are planned around their exact sizes."] },
      { h: "A few pictures you love, and one you don't", p: ["Three or four are plenty. Tell us what you like in each one. Often it is the light or the open space, not the cabinet color. A picture you dislike is just as helpful."] },
      { h: "Your budget range and your must-haves", p: ["Sharing a range early saves you time. It tells your designer which cabinet lines and surfaces to show you first. Write down three must-haves and three nice-to-haves, so it is clear what to protect if something has to give."] },
      { h: "Questions to ask while you're there", list: ["What is the lead time on this cabinet line?", "How does this surface hold up after ten years?", "What is included in the quote, and what is not?", "Who will be in my home each day?", "What does the warranty cover?"] },
    ],
    next: { label: "Book a consultation", href: "/contact" },
  },
  {
    slug: "custom-remodel-10-day-kitchen-or-refacing",
    topic: "Kitchens",
    title: "Custom remodel, 10-Day Kitchen or refacing?",
    summary: "Three ways to a new kitchen, and the two questions that usually tell you which one fits.",
    img: "/images/pf-whistler.webp",
    alt: "A bright open kitchen with a long quartz island",
    sections: [
      { h: "Question one: does the layout work?", p: ["Cook a normal dinner and pay attention. If you are crossing the room for every pan, or two people can't pass each other, the layout is the problem and new doors won't fix it. If the room works and it just looks tired, you have faster options."] },
      { h: "Question two: are the cabinet boxes sound?", p: ["Open the doors and look inside. Solid boxes with straight shelves and dry, firm floors can be kept. Swollen, sagging or water-damaged boxes should be replaced, especially under the sink."] },
      { h: "Refacing: keep the boxes, change the look", p: ["Refacing gives you new doors, drawer fronts, finishes and hardware on your existing cabinet boxes. It is the least disruptive of the three. It does not change your storage or your layout."] },
      { h: "10-Day Kitchen: all new, same footprint", p: ["The 10-Day Kitchen Program replaces the kitchen in its existing layout. Everything is chosen, ordered and staged before day one, then installed in 10 business days. Projects start at around $45,000. It is not a fit if you need to move plumbing, gas or walls."] },
      { h: "Custom: when the room itself has to change", p: ["Choose a custom remodel to move the sink, open a wall, add an island or build cabinetry around how you live. It takes more design time and a longer build, and it is the only one of the three that can fix a layout that doesn't work."] },
      { h: "Still between two?", p: ["That's common. Bring photos and rough measurements to a consultation and we will tell you which option fits, including when the smaller project is the right one."] },
    ],
    next: { label: "Compare kitchen options", href: `${R}/remodeling-packages` },
  },
  {
    slug: "how-to-plan-a-whole-home-remodel",
    topic: "Whole home",
    title: "How to plan a whole-home remodel",
    summary: "What to settle before design starts, which rooms to do first, and how to decide whether to stay or move out.",
    img: "/images/wh-open-plan.webp",
    alt: "An open kitchen and living space",
    sections: [
      { h: "Plan it all, even if you build it in stages", p: ["Rooms share walls, wiring, plumbing and flooring. If you design one at a time, you can end up opening the same wall twice. Draw the plan for the whole house first, then decide whether to build it in one go or in phases."] },
      { h: "Write down what isn't working", p: ["Walk through the house and list what frustrates you in each room. Then mark each item as layout, storage, light, wear or style. Layout problems belong at the top of the list, since they affect walls and structure. Style is the easiest thing to change later."] },
      { h: "Find out what's behind the walls", p: ["Older homes can hide dated wiring, old supply lines or past repairs. Asbestos can turn up in older flooring, ceilings and insulation, so it should be tested for before demolition. Ask what will be checked before work begins, and keep part of your budget aside for surprises."] },
      { h: "Put the work in the right order", list: ["Design, selections and permits", "Demolition and any structural work", "Plumbing, electrical, heating and cooling", "Inspections, insulation and drywall", "Cabinets, counters, tile and flooring", "Paint, fixtures and the final walkthrough"] },
      { h: "Stay or move out?", p: ["Losing one bathroom is an inconvenience. Losing the kitchen and every bathroom at once is a reason to stay somewhere else for a while. If you plan to stay, set up a temporary kitchen, agree on work hours and ask how dust will be kept out of the rooms you are using."] },
      { h: "Choose finishes together", p: ["Pick flooring, cabinet color, counters and metals as one set. A home feels calm when the same few materials repeat from room to room."] },
    ],
    next: { label: "Whole-home remodeling", href: `${R}/whole-home-remodeling` },
  },
  {
    slug: "tenant-improvement-checklist-before-you-sign",
    topic: "Commercial",
    title: "Tenant improvements: what to check before you sign",
    summary: "Questions to ask about a commercial space while you can still negotiate, from who pays for the build-out to how it can be used.",
    img: "/images/hdc-building.webp",
    alt: "The Lacey building our team built",
    sections: [
      { h: "Check the allowed use first", p: ["A space that was an office may not be approved as a clinic, a salon or a restaurant. A change of use can bring new requirements for restrooms, exits, ventilation and accessibility. Ask the city or county what the space is approved for before you plan a layout."] },
      { h: "Know who pays for what", p: ["Many leases include a tenant improvement allowance. Ask what it covers, when it is paid and what paperwork the landlord needs. Find out whether you must use the landlord's contractor and who owns the improvements when you leave."] },
      { h: "Look up, down and behind", list: ["Is there enough electrical capacity for your equipment?", "Where are the water and drain lines, and how far are they from where you need them?", "How old is the heating and cooling system, and who maintains it?", "Are the restrooms, entrance and route from parking accessible?", "Does the building have sprinklers, and will your layout change them?"] },
      { h: "Build permits into your timeline", p: ["Moving walls, plumbing or wiring generally needs permits, and review times vary by city. Try to have rent begin after the build-out, or ask for time at the start of the lease to do the work."] },
      { h: "Bring in a contractor before you sign", p: ["A walk-through before signing can show you which of two spaces will cost less to finish. It also gives you real information to negotiate with. We work with tenants, landlords and brokers, and we are happy to walk a space with you."] },
      { h: "Have the lease reviewed", p: ["This is general information, not legal advice. Have an attorney look over the lease, especially the sections on improvements, repairs and restoring the space when you move out."] },
    ],
    next: { label: "Tenant improvements", href: "/services/construction-services/commercial-construction/tenant-improvements-ti" },
  },
];

export const postHref = (slug: string) => `/resources/advice-blog/${slug}`;

// Reading time at about 200 words a minute.
export function readMinutes(p: Post): number {
  const words = p.sections.flatMap((s) => [s.h, ...(s.p ?? []), ...(s.list ?? [])]).join(" ").split(/\s+/).length;
  return Math.ceil(words / 200);
}
