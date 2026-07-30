import { createFileRoute, Link } from "@tanstack/react-router";
import workWedding from "@/assets/work-wedding.jpg";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services & Investment — Atelier Noir" },
      {
        name: "description",
        content:
          "Wedding, portrait and commercial photography collections, what each includes, and studio investment levels.",
      },
      { property: "og:title", content: "Services & Investment — Atelier Noir" },
      {
        property: "og:description",
        content:
          "Photography collections for weddings, portraits and brands, with clear investment levels.",
      },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: Services,
});

const collections = [
  {
    name: "Portrait Sitting",
    from: "from $1,800",
    summary:
      "A two-hour studio or location sitting for individuals, families and founders.",
    includes: [
      "Pre-session direction & wardrobe notes",
      "2 hours, one location",
      "40 retouched archival files",
      "One 11×14 fine art print",
    ],
  },
  {
    name: "Wedding Commission",
    from: "from $9,500",
    summary:
      "Full-day documentary and editorial coverage, led personally by the studio director.",
    includes: [
      "Ten hours, two photographers",
      "Engagement sitting included",
      "600+ retouched archival files",
      "Hand-bound linen album, 40 spreads",
    ],
    featured: true,
  },
  {
    name: "Commercial & Brand",
    from: "from $4,200 / day",
    summary:
      "Product, campaign and interior photography with tethered capture and colour management.",
    includes: [
      "Art direction & shot list",
      "Studio, crew and lighting",
      "Licensed usage, negotiable term",
      "Delivery in 7 working days",
    ],
  },
];

const process = [
  { n: "01", t: "Enquiry", d: "You share the date, the place and the feeling you're after." },
  { n: "02", t: "Consultation", d: "We meet in studio or by video to shape the commission." },
  { n: "03", t: "The day", d: "We work quietly, directing only where it serves the frame." },
  { n: "04", t: "The archive", d: "Edited galleries, then prints and albums made to last." },
];

function Services() {
  return (
    <>
      <section className="px-6 pt-40 pb-20 md:px-12 md:pt-56">
        <div className="mx-auto max-w-[1600px]">
          <p className="eyebrow">Collections</p>
          <h1 className="mt-8 max-w-3xl font-display text-5xl leading-[0.95] md:text-8xl">
            Services &amp; <span className="italic gold-text">investment</span>
          </h1>
        </div>
      </section>

      <section className="px-6 pb-28 md:px-12">
        <div className="mx-auto grid max-w-[1600px] gap-6 md:grid-cols-3">
          {collections.map((c) => (
            <article
              key={c.name}
              className={`flex flex-col p-10 ${
                c.featured ? "frame border-primary/60" : "frame"
              }`}
            >
              <h2 className="font-display text-3xl">{c.name}</h2>
              <p className="mt-3 text-[0.7rem] uppercase tracking-[0.24em] text-primary">
                {c.from}
              </p>
              <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
                {c.summary}
              </p>
              <ul className="mt-8 space-y-3 border-t border-border pt-8 text-sm text-muted-foreground">
                {c.includes.map((i) => (
                  <li key={i} className="flex gap-3">
                    <span className="text-primary">—</span>
                    <span>{i}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-10 pt-2">
                <Link to="/contact" className={c.featured ? "btn-gold" : "btn-outline-gold"}>
                  Enquire
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden">
        <img
          src={workWedding}
          alt="Couple silhouetted in a candlelit chapel"
          width={1600}
          height={1000}
          loading="lazy"
          className="h-[50vh] w-full object-cover md:h-[70vh]"
        />
        <div className="veil absolute inset-0" />
      </section>

      <section className="px-6 py-28 md:px-12 md:py-40">
        <div className="mx-auto max-w-[1600px]">
          <p className="eyebrow">How we work</p>
          <div className="mt-14 grid gap-12 md:grid-cols-4">
            {process.map((p) => (
              <div key={p.n}>
                <p className="font-display text-5xl text-primary/60">{p.n}</p>
                <h3 className="mt-5 font-display text-2xl">{p.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
