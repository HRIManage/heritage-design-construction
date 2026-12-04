import Image from "next/image";
import Link from "next/link";
import { COLLECTIONS, DESIGN_CARD } from "@/lib/collections";

// The sister site's collections strip: tall photo cards in a row you scroll sideways (swipe, trackpad or the
// scrollbar), each naming a category and what it covers. On the showroom page the cards jump to that category's
// brand list; elsewhere they open the showroom page at it. The design card closes the row unless hideDesign is set.
export default function Collections({
  eyebrow = "The collections",
  title,
  text,
  linkBase = "/about/showroom",
  hideDesign = false,
  tone = "dark",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  text?: string;
  linkBase?: string;
  hideDesign?: boolean;
  tone?: "dark" | "light";
}) {
  const cards = [
    ...COLLECTIONS.map((c) => ({ key: c.id, t: c.t, p: c.p, img: c.img, alt: c.alt, href: `${linkBase}#cat-${c.id}` })),
    ...(hideDesign ? [] : [{ key: "design", ...DESIGN_CARD }]),
  ];
  return (
    <section className={`lxc ${tone === "light" ? "lxc-light on-light" : ""}`} aria-label="Showroom collections">
      <div className="wrap lxc-head lx-rv">
        <div>
          <div className="eyebrow">{eyebrow}</div>
          <h2 className="h2">{title}</h2>
        </div>
        {text ? <p>{text}</p> : null}
      </div>
      <div className="lxc-track" tabIndex={0} aria-label="Collections, scroll sideways for more">
        {cards.map((c, i) => (
          <Link key={c.key} href={c.href} className="lxc-card lx-clip">
            <Image src={c.img} alt={c.alt} fill sizes="(max-width: 640px) 80vw, 360px" />
            <span className="lxc-body">
              <span className="lxc-n">{String(i + 1).padStart(2, "0")}</span>
              <span className="lxc-t">{c.t}</span>
              <span className="lxc-p">{c.p}</span>
              <span className="lxc-go">Explore →</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
