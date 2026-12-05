import Image from "next/image";
import { SHOWROOM_PHOTOS } from "@/components/sections/Showroom";

// Full-screen showroom photos that stack over each other as you scroll (each one sticks, the next slides over),
// from the sister site's "Visit the Design Center" section. Photos come from SHOWROOM_PHOTOS
// (components/sections/Showroom.tsx), the one list the photo updates edit, so new showroom photos appear here
// automatically. LABELS names the ones we know; others use a short label.
const LABELS: Record<string, string> = {
  "/images/hdc-showroom-floor.webp": "Showroom floor",
  "/images/sr-wide.webp": "Kitchen displays",
  "/images/sr-showplace.webp": "Showplace kitchen",
  "/images/sr-showplace-island.webp": "Showplace island",
  "/images/sr-waterfall-island.webp": "Waterfall island",
  "/images/sr-island-detail.webp": "Island detail",
  "/images/sr-sage-walnut.webp": "Sage & walnut",
  "/images/sr-wine-bar.webp": "Wine bar",
  "/images/sr-lectus.webp": "Lectus kitchen",
  "/images/sr-range.webp": "Oak & range",
  "/images/sr-showers.webp": "Shower displays",
  "/images/sr-vanity.webp": "Bath vanity",
  "/images/sr-slab-tub.webp": "Slabs & tub",
  "/images/sr-wetbar.webp": "Walnut wet bar",
  "/images/sr-pantry.webp": "Oak pantry",
  "/images/hdc-reception.webp": "Front desk",
};

const pad = (n: number) => String(n).padStart(2, "0");

export default function ShowroomStack({ tone = "light" }: { tone?: "light" | "dark" }) {
  const rooms = SHOWROOM_PHOTOS.map((p) => ({ ...p, label: LABELS[p.src] ?? "Showroom" }));
  return (
    <div className={`lxr-stack ${tone === "dark" ? "is-dark" : ""}`}>
      {rooms.map((r, i) => (
        <div key={r.src} className="lxr-room" style={{ zIndex: i + 1 }}>
          <figure className="lxr-frame" data-lx-first={i === 0 || undefined}>
            <Image src={r.src} alt={r.alt} fill sizes="100vw" />
            <figcaption>
              <span className="lxr-count">{pad(i + 1)} / {pad(rooms.length)}</span>
              <span className="lxr-name">{r.label}</span>
            </figcaption>
          </figure>
        </div>
      ))}
    </div>
  );
}
