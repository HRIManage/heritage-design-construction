import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Contact from "@/components/sections/Contact";

export const metadata: Metadata = {
  alternates: { canonical: "/resources/advice-blog" },
  title: "Advice & Blog | Remodeling Resources",
  description: "Planning advice for kitchen, bathroom, whole-home and commercial projects from the Heritage Design & Construction team.",
};

const TOPICS = ["Kitchens", "Bathrooms", "Whole home", "Commercial", "Design"];
// Photos stand in until each article has its own image.
const POSTS = [
  { topic: "Kitchens", img: "/images/sc-walnut-detail.webp", alt: "Walnut cabinetry with a quartz countertop" },
  { topic: "Bathrooms", img: "/images/sc-tile-blue.webp", alt: "Blue vertical wall tile behind a vanity" },
  { topic: "Design", img: "/images/sc-door-hardware.webp", alt: "Cabinet door samples with brass and black hardware" },
  { topic: "Kitchens", img: "/images/pf-whistler.webp", alt: "A bright open kitchen with a long quartz island" },
  { topic: "Whole home", img: "/images/wh-open-plan.webp", alt: "An open kitchen and living space" },
  { topic: "Commercial", img: "/images/hdc-building.webp", alt: "The Lacey building our team built" },
];

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Resources · Advice"
        title={<>Planning <em>resources.</em></>}
        image="/images/sr-vanity.webp"
        lede="Ideas and practical advice to help you plan your kitchen, bath or whole-home project."
        crumbs={[{ label: "Resources", href: "/resources" }, { label: "Advice / Blog", href: "/resources/advice-blog" }]}
      />

      <section className="band bg-paper on-light">
        <div className="wrap">
          <ul className="topics filters-row" aria-label="Topics">
            {TOPICS.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <div className="posts">
            {POSTS.map((p, i) => (
              <article key={i}>
                <div className="post-img fig-clip"><img src={p.img} alt={p.alt} loading="lazy" /></div>
                <span className="num">{p.topic} · [X] min read</span>
                <h3>[Article title]</h3>
                <p>[One-sentence summary of the article.]</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Contact photo={{ src: "/images/sr-wine-bar.webp", alt: "Walnut wine bar with a brass faucet and stone counter" }} />
    </>
  );
}
