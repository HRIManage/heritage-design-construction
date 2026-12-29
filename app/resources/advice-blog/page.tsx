import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import Contact from "@/components/sections/Contact";
import { POSTS, postHref, readMinutes } from "@/lib/posts";

export const metadata: Metadata = {
  alternates: { canonical: "/resources/advice-blog" },
  title: "Remodeling Advice & Blog",
  description: "Planning advice for kitchen, bathroom, whole-home and commercial projects from the Heritage Design & Construction team.",
};

const TOPICS = ["Kitchens", "Bathrooms", "Whole home", "Commercial", "Design"];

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
            {POSTS.map((p) => (
              <article key={p.slug}>
                <Link className="post-img fig-clip" href={postHref(p.slug)} tabIndex={-1} aria-hidden="true"><img src={p.img} alt="" loading="lazy" /></Link>
                <span className="num">{p.topic} · {readMinutes(p)} min read</span>
                <h2 className="post-t"><Link href={postHref(p.slug)}>{p.title}</Link></h2>
                <p>{p.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Contact />
    </>
  );
}
