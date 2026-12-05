import { GALLERY_FILTERS, GALLERY_ITEMS } from "@/data/galleryItems";
import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";

export const isPldt = (item) => item.category.startsWith("PLDT");
// Background for a gallery header: the photo under a dark fade when there is one, otherwise a terminal grid.
export const gridBackground = (item, gridAlpha = 0.08) => {
  const line = isPldt(item) ? `rgba(255,179,71,${gridAlpha})` : `rgba(61,255,127,${gridAlpha})`;
  return {
    backgroundImage: `linear-gradient(rgba(3,6,3,0.2), rgba(3,6,3,0.95)), repeating-linear-gradient(90deg, ${line} 0 1px, transparent 1px 22px), repeating-linear-gradient(0deg, ${line} 0 1px, transparent 1px 22px)`,
  };
};

export const galleryBackground = (item) =>
  item.image
    ? {
        backgroundImage: `linear-gradient(rgba(3,6,3,0.05), rgba(3,6,3,0.35) 45%, rgba(3,6,3,0.95)), url("${item.image}")`,
        backgroundSize: "cover",
        backgroundPosition: "center 40%",
      }
    : gridBackground(item);

const flagFor =(tab) => (tab === "All" ? "--all" : `--${tab.split(",")[0].toLowerCase().replace(/\s+/g, "-")}`);

// Filterable photo gallery. Clicking a card calls onOpenItem(indexInGalleryItems).
export default function GallerySection({ galleryFilter, onFilterChange, onOpenItem }) {
  const filteredGallery =
    galleryFilter === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === galleryFilter);

  return (
    <section id="gallery" className="scroll-mt-24 space-y-6">
      <SectionHeader command="ls ~/gallery" title="Tour photo gallery">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter gallery">
          {GALLERY_FILTERS.map((tab) => (
            <button
              key={tab}
              onClick={() => onFilterChange(tab)}
              aria-pressed={galleryFilter === tab}
              className={`px-2.5 py-1 text-xs transition-colors ${
                galleryFilter === tab
                  ? "bg-term-green text-term-void"
                  : "text-term-dim border border-term-line hover:text-term-green hover:border-term-green/50"
              }`}
            >
              {flagFor(tab)}
              {tab === "All" ? ` (${GALLERY_ITEMS.length})` : ""}
            </button>
          ))}
        </div>
      </SectionHeader>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredGallery.map((item) => {
          const actualIndex = GALLERY_ITEMS.findIndex((g) => g.id === item.id);
          const amber = isPldt(item);
          const accent = amber ? "text-term-amber" : "text-term-green";
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenItem(actualIndex)}
              className={`group text-left border bg-term-panel/90 overflow-hidden transition-colors box-glow ${
                amber ? "border-term-amber/35 hover:border-term-amber" : "border-term-green/30 hover:border-term-green"
              }`}
            >
              <div
                className="relative h-52 p-5 flex flex-col justify-between border-b border-term-line"
                style={galleryBackground(item)}
              >
                <div className="flex items-center justify-between text-xs">
                  <span className={`${accent} border border-current px-2 py-0.5`}>{item.badge}</span>
                  <span className="text-term-dim">{item.id}.jpg</span>
                </div>

                <div>
                  <p className="text-xs text-term-dim mb-1">
                    {item.location} <span className="text-term-line">|</span> {item.date}
                  </p>
                  <h3
                    className={`font-display text-4xl leading-none ${
                      amber ? "text-term-amber text-glow-amber" : "text-term-green text-glow"
                    }`}
                  >
                    {item.title}
                  </h3>
                </div>
              </div>

              <div className="p-5 space-y-2">
                <p className="text-sm font-semibold text-term-glow">{item.subtitle}</p>
                <p className="text-sm text-term-glow/70 leading-relaxed">{item.description}</p>
                <p className={`text-xs pt-1 ${accent} opacity-70 group-hover:opacity-100`}>&gt; open</p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
