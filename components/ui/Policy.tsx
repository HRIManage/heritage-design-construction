import type { ReactNode } from "react";

// Plain reading layout for the privacy policy and accessibility statement: a narrow column of short sections.
export type PolicySection = { h: string; body: ReactNode };

export default function Policy({ updated, sections }: { updated: ReactNode; sections: PolicySection[] }) {
  return (
    <section className="band bg-off on-light">
      <div className="wrap policy">
        <p className="policy-updated">Last updated: {updated}</p>
        {sections.map((s) => (
          <div className="policy-sec" key={s.h}>
            <h2>{s.h}</h2>
            <div className="prose">{s.body}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
