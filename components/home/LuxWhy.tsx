import Image from "next/image";
import { REASONS } from "@/components/sections/Why";
import { Quotes } from "@/components/sections/Stories";
import { reviewsFor } from "@/lib/reviews";

// Why Heritage in the sister site's layout: the heading and team photo hold still on the left while the numbered
// reasons scroll past on the right. Client reviews follow in their own dark band.
export default function LuxWhy() {
  const reviews = reviewsFor().filter((r) => !r.placeholder);
  return (
    <>
      <section className="lxy on-light" id="why">
        <div className="lx-wrap lxy-grid">
          <div className="lxy-head lx-rv">
            <div className="eyebrow">Why Heritage</div>
            <h2 className="h2">Not just a contractor. <em>A design-build house.</em></h2>
            <figure className="lxy-fig">
              <Image src="/images/about-team.webp" alt="The Heritage team in the showroom" fill sizes="(max-width: 860px) 100vw, 38vw" />
            </figure>
          </div>
          <ol className="lxy-list">
            {REASONS.map(([t, p], i) => (
              <li key={t} className="lx-rv">
                <span className="lxy-n">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <h3>{t}</h3>
                  <p>{p}</p>
                </span>
              </li>
            ))}
            <li className="lxy-more lx-rv"><a className="link" href="/about">About us →</a></li>
          </ol>
        </div>
      </section>
      {reviews.length > 0 && (
        <section className="lxq" id="reviews">
          <div className="lx-wrap lxq-grid">
            <div className="lxq-head lx-rv">
              <div className="eyebrow">Client stories</div>
              <h2 className="h2">Trusted by <em>our clients.</em></h2>
            </div>
            <div className="lxq-quotes lx-rv">
              <Quotes list={reviews} />
            </div>
          </div>
        </section>
      )}
    </>
  );
}
