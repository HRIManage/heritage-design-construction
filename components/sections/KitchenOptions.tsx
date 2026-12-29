import type React from "react";
import Fact from "@/components/ui/Fact";
import { FACTS } from "@/lib/site";

export default function KitchenOptions() {
  return (
    <>
<section className="kpaths on-light" id="kitchen-options">
  <div className="wrap">
    <div className="head"><div className="left"><div className="eyebrow">Kitchen options</div><h2 className="h2">Three ways to a <em>new kitchen.</em></h2></div>
      <a className="btn" href="/contact">Not sure which? Ask us →</a></div>
    <div className="kp3">
      <a className="kp" href="/services/remodeling-services/kitchen-remodeling" data-rv style={{'--d': '0s'} as React.CSSProperties}><span className="kic" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3 3h18v18H3z" /><path d="M3 9h7v12M14 3v8h7" /><path d="M14 15h3" /></svg></span><span className="tag">Full transformation</span><h3>Custom Kitchen Remodel</h3><p>A fully custom design: new layout, cabinetry, stone, lighting and structural changes.</p>
        <dl><div><dt>Layout</dt><dd>Can change</dd></div><div><dt>Cabinets</dt><dd>All new, custom</dd></div></dl><span className="go">Explore custom</span></a>
      <a className="kp feat" href="/services/remodeling-services/kitchen-remodeling/10-day-kitchen-program" data-rv style={{'--d': '.12s'} as React.CSSProperties}><span className="badge">Fixed 10-day schedule</span><span className="kic" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="1" /><path d="M3 10h18M8 3v4M16 3v4" /><text x="12" y="18.6" textAnchor="middle" fontSize="7" fontFamily="Manrope,Arial" fontWeight="700" fill="currentColor" stroke="none">10</text></svg></span><span className="tag">Planned program</span><h3>10-Day Kitchen Program</h3><p>Same layout, all-new kitchen, installed in 10 business days with everything staged before day one.</p>
        <dl><div><dt>Layout</dt><dd>Stays the same</dd></div><div><dt>Starting from</dt><dd>$45,000</dd></div></dl><span className="go">See the 10 days</span></a>
      <a className="kp" href="/services/remodeling-services/kitchen-remodeling/cabinet-refacing" data-rv style={{'--d': '.24s'} as React.CSSProperties}><span className="kic" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="4" y="3" width="11" height="18" rx="1" /><path d="M7 6h5v12H7z" /><path d="M17 8l3-3 1.5 1.5-3 3z" /><path d="M17 8l-1.5 4" /></svg></span><span className="tag">Refresh what you have</span><h3>Cabinet Refacing</h3><p>New doors, drawer fronts and finishes on your existing cabinet boxes, for a whole new look without replacing the cabinets.</p>
        <dl><div><dt>Layout</dt><dd>Stays the same</dd></div><div><dt>Pricing</dt><dd><Fact v={FACTS.refacingPrice} /></dd></div></dl><span className="go">Ask about refacing</span></a>
    </div>
  </div>
</section>
    </>
  );
}
