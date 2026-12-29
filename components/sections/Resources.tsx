import Link from "next/link";
import { POSTS, postHref, readMinutes } from "@/lib/posts";

const GUIDES = [
  { href: "/resources/financing", k: "Financing", t: "Flexible ways to invest.", d: "Our preferred lender and other ways to fund a remodel." },
  { href: "/resources/faqs", k: "FAQs", t: "Questions, answered.", d: "Programs, permits and living at home during a remodel." },
];

export default function Resources() {
  return (
    <section className="band bg-paper on-light" id="resources">
      <div className="wrap">
        <div className="ed-head">
          <div><div className="eyebrow">Resources</div><h2 className="h2">Planning <em>resources.</em></h2></div>
          <p className="ed-aside"><Link href="/resources/advice-blog">All articles →</Link></p>
        </div>
        <ul className="idx">
          {GUIDES.map((g) => (
            <li key={g.k}><a href={g.href}><span className="idx-k">{g.k}</span><span className="idx-t">{g.t}</span><span className="idx-d">{g.d}</span><i aria-hidden="true">→</i></a></li>
          ))}
          {POSTS.slice(0, 3).map((p) => (
            <li key={p.slug}><Link href={postHref(p.slug)}><span className="idx-k">Journal · {p.topic}</span><span className="idx-t">{p.title}</span><span className="idx-d">{readMinutes(p)} min read</span><i aria-hidden="true">→</i></Link></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
