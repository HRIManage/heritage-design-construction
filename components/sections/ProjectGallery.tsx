import GalleryGrid from "@/components/ui/GalleryGrid";
import { KINDS, PROJECTS } from "@/lib/portfolio";

// The portfolio as the sister site's gallery: every finished project in one masonry, filtered by category.
// Showroom displays are deliberately left out; this is client work only.
const TAG: Record<string, string> = { kitchen: "Kitchen", bath: "Bathroom", whole: "Whole home" };

export default function ProjectGallery() {
  const photos = PROJECTS.map((p) => ({
    src: p.img,
    alt: p.alt,
    group: p.kind,
    tag: TAG[p.kind],
    title: `${KINDS.find((k) => k.k === p.kind)!.name} – ${p.city || "[City]"}`,
  }));
  return (
    <section className="band bg-off on-light gx-band" id="portfolio">
      <div className="wrap">
        <div className="gx-head lx-rv">
          <div>
            <div className="eyebrow">Projects</div>
            <h2 className="h2">The <em>gallery.</em></h2>
          </div>
          <p>Kitchens, bathrooms and whole-home remodels our team designed and built. Tap any photo to see it full size.</p>
        </div>
        <GalleryGrid photos={photos} filters={KINDS.map((k) => ({ k: k.k, label: k.label }))} />
      </div>
    </section>
  );
}
