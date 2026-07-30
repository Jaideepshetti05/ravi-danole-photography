import { createFileRoute } from "@tanstack/react-router";
import studio from "@/assets/studio.jpg";
import workPortrait from "@/assets/work-portrait.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "The Studio — Atelier Noir Photography" },
      {
        name: "description",
        content:
          "Inside Atelier Noir: a small photography studio working in cinematic light, archival printing and unhurried craft.",
      },
      { property: "og:title", content: "The Studio — Atelier Noir Photography" },
      {
        property: "og:description",
        content:
          "A small photography studio working in cinematic light, archival printing and unhurried craft.",
      },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

function About() {
  return (
    <>
      <section className="px-6 pt-40 pb-20 md:px-12 md:pt-56">
        <div className="mx-auto grid max-w-[1600px] gap-16 md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="eyebrow">The studio</p>
            <h1 className="mt-8 font-display text-5xl leading-[0.95] md:text-7xl">
              Fewer frames,
              <span className="block italic gold-text">made properly.</span>
            </h1>
            <p className="mt-10 max-w-lg text-sm leading-relaxed text-muted-foreground">
              Atelier Noir began in a single rented darkroom in 2009. Today the
              studio occupies two floors on Rue Volney, but the method has not
              changed: available light where it flatters, shaped light where it
              doesn't, and never more direction than a moment can carry.
            </p>
            <p className="mt-6 max-w-lg text-sm leading-relaxed text-muted-foreground">
              Every commission is photographed by the studio director and finished
              by hand. Files are colour-managed, backed to three archives, and
              printed on cotton rag rated beyond a century.
            </p>
          </div>
          <img
            src={workPortrait}
            alt="Fine art black and white portrait made in the studio"
            width={1200}
            height={1500}
            loading="lazy"
            className="frame w-full object-cover"
          />
        </div>
      </section>

      <section className="px-6 pb-28 md:px-12">
        <div className="mx-auto grid max-w-[1600px] gap-10 border-y border-border py-16 sm:grid-cols-3">
          {[
            { k: "16", v: "Years photographing" },
            { k: "24", v: "Commissions a year, by choice" },
            { k: "11", v: "Countries worked in" },
          ].map((s) => (
            <div key={s.v}>
              <p className="font-display text-6xl text-primary">{s.k}</p>
              <p className="mt-3 text-[0.7rem] uppercase tracking-[0.24em] text-muted-foreground">
                {s.v}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden">
        <img
          src={studio}
          alt="Dark minimalist photography studio interior"
          width={1600}
          height={1000}
          loading="lazy"
          className="h-[55vh] w-full object-cover md:h-[75vh]"
        />
        <div className="veil absolute inset-0" />
        <p className="absolute bottom-10 left-6 max-w-md font-display text-2xl italic md:bottom-16 md:left-12 md:text-4xl">
          "A photograph should still be worth looking at when everyone in it has
          changed."
        </p>
      </section>
    </>
  );
}
