import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/ui/PageHero";
import JsonLd from "@/components/ui/JsonLd";
import Linkify from "@/components/ui/Linkify";
import Contact from "@/components/sections/Contact";
import { POSTS, postHref, readMinutes } from "@/lib/posts";
import { BASE_URL, SITE } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = POSTS.find((x) => x.slug === slug);
  if (!p) return {};
  return { title: p.title, description: p.summary, alternates: { canonical: postHref(p.slug) } };
}

// One advice article, in the same narrow reading layout as the policy pages.
export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const p = POSTS.find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <>
      <PageHero
        eyebrow={`Advice · ${p.topic}`}
        title={p.title}
        image={p.img}
        lede={p.summary}
        crumbs={[
          { label: "Resources", href: "/resources" },
          { label: "Advice / Blog", href: "/resources/advice-blog" },
          { label: p.title, href: postHref(p.slug) },
        ]}
      />
      <article className="band bg-off on-light">
        <div className="wrap policy">
          <p className="policy-updated">{readMinutes(p)} min read</p>
          {p.sections.map((s) => (
            <div className="policy-sec" key={s.h}>
              <h2>{s.h}</h2>
              <div className="prose">
                {s.p?.map((t) => <p key={t}><Linkify text={t} /></p>)}
                {s.list && <ul>{s.list.map((t) => <li key={t}>{t}</li>)}</ul>}
              </div>
            </div>
          ))}
          <div className="btns">
            <Link className="btn btn-ink" href={p.next.href}>{p.next.label} →</Link>
            <Link className="btn" href="/resources/advice-blog">All articles</Link>
          </div>
        </div>
      </article>
      <Contact />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: p.title,
          description: p.summary,
          image: BASE_URL + p.img,
          url: BASE_URL + postHref(p.slug),
          author: { "@type": "Organization", name: SITE.name, url: BASE_URL },
          publisher: { "@id": `${BASE_URL}/#business` },
        }}
      />
    </>
  );
}
