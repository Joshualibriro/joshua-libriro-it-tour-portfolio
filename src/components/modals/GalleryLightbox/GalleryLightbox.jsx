import { useEffect } from "react";
import { GALLERY_ITEMS } from "@/data/galleryItems";
import ModalShell from "@/components/ui/ModalShell/ModalShell";
import { isPldt } from "@/components/sections/GallerySection/GallerySection";

// Lightbox for a gallery item. Supports Escape and left/right arrow keys.
export default function GalleryLightbox({ index, onChangeIndex, onClose }) {
  const total = GALLERY_ITEMS.length;
  const item = GALLERY_ITEMS[index];

  const showPrevious = () => onChangeIndex((index - 1 + total) % total);
  const showNext = () => onChangeIndex((index + 1) % total);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowRight") showNext();
      if (e.key === "ArrowLeft") showPrevious();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  if (!item) return null;
  const amber = isPldt(item);

  return (
    <ModalShell
      title={`view ~/gallery/${item.id}.jpg`}
      tone={amber ? "amber" : "green"}
      onClose={onClose}
      bodyClassName=""
    >
      <div
        key={item.id}
        className="crt-on h-56 p-6 sm:p-8 flex flex-col justify-between border-b border-term-line"
        style={{
          backgroundImage: `linear-gradient(rgba(3,6,3,0.15), rgba(3,6,3,0.95)), repeating-linear-gradient(90deg, ${
            amber ? "rgba(255,179,71,0.1)" : "rgba(61,255,127,0.1)"
          } 0 1px, transparent 1px 22px), repeating-linear-gradient(0deg, ${
            amber ? "rgba(255,179,71,0.1)" : "rgba(61,255,127,0.1)"
          } 0 1px, transparent 1px 22px)`,
        }}
      >
        <span className={`self-start text-xs border border-current px-2 py-0.5 ${amber ? "text-term-amber" : "text-term-green"}`}>
          {item.badge}
        </span>
        <div>
          <p className="text-xs text-term-dim">
            {item.location} <span className="text-term-line">|</span> {item.date}
          </p>
          <h3
            className={`font-display text-5xl leading-none mt-1 ${
              amber ? "text-term-amber text-glow-amber" : "text-term-green text-glow"
            }`}
          >
            {item.title}
          </h3>
        </div>
      </div>

      <div className="p-5 sm:p-7 space-y-5">
        <div>
          <h4 className="font-semibold text-term-glow">{item.subtitle}</h4>
          <p className="text-sm text-term-glow/75 mt-2 leading-relaxed">{item.description}</p>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-term-line text-sm">
          <button onClick={showPrevious} className="px-3 py-1.5 border border-term-line text-term-green hover:bg-term-green/10">
            &lt; prev
          </button>
          <span className="text-xs text-term-dim tabular-nums">
            {index + 1}/{total}
          </span>
          <button onClick={showNext} className="px-3 py-1.5 border border-term-line text-term-green hover:bg-term-green/10">
            next &gt;
          </button>
        </div>
      </div>
    </ModalShell>
  );
}
