import { createFileRoute } from "@tanstack/react-router";
import workWedding from "@/assets/work-wedding.jpg";
import workPortrait from "@/assets/work-portrait.jpg";
import workEditorial from "@/assets/work-editorial.jpg";
import workProduct from "@/assets/work-product.jpg";
import hero from "@/assets/hero.jpg";
import studio from "@/assets/studio.jpg";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio — Atelier Noir Photography" },
      {
        name: "description",
        content:
          "Selected wedding, portrait, editorial and commercial photography from the Atelier Noir studio archive.",
      },
      { property: "og:title", content: "Portfolio — Atelier Noir Photography" },
      {
        property: "og:description",
        content:
          "Selected wedding, portrait, editorial and commercial photography from the Atelier Noir archive.",
      },
      { property: "og:url", content: "/portfolio" },
    ],
    links: [{ rel: "canonical", href: "/portfolio" }],
  }),
  component: Portfolio,
});

const works = [
  {
    src: hero,
    alt: "Bride in a silk gown in a marble hall",
    title: "The Marble Hall",
    meta: "Wedding · Palazzo Reale",
    w: 1920,
    h: 1200,
    span: "md:col-span-2",
  },
  {
    src: workPortrait,
    alt: "Fine art black and white portrait",
    title: "Study in Shadow",
    meta: "Portraiture · Studio",
    w: 1200,
    h: 1500,
    span: "",
  },
  {
    src: workEditorial,
    alt: "Editorial fashion photograph with flowing dark fabric",
    title: "Noir Couture",
    meta: "Editorial · Season IX",
    w: 1200,
    h: 1500,
    span: "",
  },
  {
    src: workWedding,
    alt: "Couple in a candlelit chapel",
    title: "Candlelight Vows",
    meta: "Wedding · Chapel of St. Cyr",
    w: 1600,
    h: 1000,
    span: "md:col-span-2",
  },
  {
    src: workProduct,
    alt: "Gold watch on dark stone",
    title: "Calibre",
    meta: "Commercial · Horology",
    w: 1200,
    h: 1500,
    span: "",
  },
  {
    src: studio,
    alt: "Dark photography studio interior",
    title: "The Room",
    meta: "Studio · Rue Volney",
    w: 1600,
    h: 1000,
    span: "",
  },
];

function Portfolio() {
  return (
    <>
      <section className="px-6 pt-40 pb-20 md:px-12 md:pt-56">
        <div className="mx-auto max-w-[1600px]">
          <p className="eyebrow">The archive</p>
          <h1 className="mt-8 font-display text-5xl leading-[0.95] md:text-8xl">
            Portfolio
          </h1>
          <p className="mt-8 max-w-lg text-sm leading-relaxed text-muted-foreground">
            A curated selection from recent commissions. Full galleries are shared
            privately during consultation.
          </p>
        </div>
      </section>

      <section className="px-6 pb-32 md:px-12">
        <div className="mx-auto grid max-w-[1600px] gap-6 md:grid-cols-2">
          {works.map((w) => (
            <figure key={w.title} className={`group relative overflow-hidden ${w.span}`}>
              <img
                src={w.src}
                alt={w.alt}
                width={w.w}
                height={w.h}
                loading="lazy"
                className="h-[60vh] w-full object-cover transition-transform duration-[1600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] md:h-[76vh]"
              />
              <div className="veil absolute inset-0 opacity-80" />
              <figcaption className="absolute bottom-8 left-8 right-8">
                <p className="eyebrow">{w.meta}</p>
                <h2 className="mt-2 font-display text-3xl italic">{w.title}</h2>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
