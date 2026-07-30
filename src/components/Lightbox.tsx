import { useEffect, useState } from "react";

export type GalleryItem = {
  src: string;
  alt: string;
  title: string;
  meta: string;
  w: number;
  h: number;
};

export function Lightbox({ items }: { items: GalleryItem[] }) {
  const [index, setIndex] = useState<number | null>(null);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowRight") setIndex((i) => ((i ?? 0) + 1) % items.length);
      if (e.key === "ArrowLeft")
        setIndex((i) => ((i ?? 0) - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, items.length]);

  return (
    <>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((it, i) => (
          <button
            key={it.title + i}
            type="button"
            onClick={() => setIndex(i)}
            className="group relative overflow-hidden text-left"
          >
            <img
              src={it.src}
              alt={it.alt}
              width={it.w}
              height={it.h}
              loading="lazy"
              className="h-[300px] w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06] md:h-[360px]"
            />
            <div className="veil absolute inset-0 opacity-90" />
            <div className="absolute bottom-4 left-4 right-4">
              <p className="eyebrow !text-[0.6rem]">{it.meta}</p>
              <h3 className="mt-1 font-display text-2xl italic">{it.title}</h3>
            </div>
          </button>
        ))}
      </div>

      {index !== null && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/95 p-4 animate-fade-in"
          onClick={() => setIndex(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            aria-label="Close"
            className="absolute right-6 top-6 text-[0.7rem] uppercase tracking-[0.24em] text-primary"
            onClick={() => setIndex(null)}
          >
            Close
          </button>
          <button
            type="button"
            aria-label="Previous"
            className="absolute left-4 text-3xl text-primary"
            onClick={(e) => {
              e.stopPropagation();
              setIndex((i) => ((i ?? 0) - 1 + items.length) % items.length);
            }}
          >
            ‹
          </button>
          <figure className="max-h-[86vh] max-w-[92vw]" onClick={(e) => e.stopPropagation()}>
            <img
              src={items[index].src}
              alt={items[index].alt}
              className="max-h-[78vh] w-auto object-contain"
            />
            <figcaption className="mt-4 text-center">
              <p className="eyebrow">{items[index].meta}</p>
              <p className="mt-1 font-display text-2xl italic">{items[index].title}</p>
            </figcaption>
          </figure>
          <button
            type="button"
            aria-label="Next"
            className="absolute right-4 text-3xl text-primary"
            onClick={(e) => {
              e.stopPropagation();
              setIndex((i) => ((i ?? 0) + 1) % items.length);
            }}
          >
            ›
          </button>
        </div>
      )}
    </>
  );
}
