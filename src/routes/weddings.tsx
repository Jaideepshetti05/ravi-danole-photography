import { createFileRoute, Link } from "@tanstack/react-router";
import inHero from "@/assets/in-hero.jpg";
import inHaldi from "@/assets/in-haldi.jpg";
import inMehendi from "@/assets/in-mehendi.jpg";
import inReception from "@/assets/in-reception.jpg";
import inDrone from "@/assets/in-drone.jpg";
import { TrustBar } from "@/components/TrustBar";
import { STUDIO, waLink, CITIES, PACKAGES } from "@/lib/studio";

export const Route = createFileRoute("/weddings")({
  head: () => ({
    meta: [
      { title: "Best Wedding Photographer Karnataka | Atelier Noir Bangalore" },
      {
        name: "description",
        content:
          "Luxury wedding photography in Bangalore, Mysore, Mangalore and Coorg. Candid coverage, 4K cinematic films, drone and premium albums from ₹45,000.",
      },
      { property: "og:title", content: "Wedding Photography — Atelier Noir Bangalore" },
      {
        property: "og:description",
        content:
          "Candid wedding photography and cinematic films across Karnataka. 1000+ events covered.",
      },
      { property: "og:url", content: "/weddings" },
    ],
    links: [{ rel: "canonical", href: "/weddings" }],
  }),
  component: Weddings,
});

const rituals = [
  { img: inHaldi, t: "Haldi", d: "Bright, joyful morning coverage with family candids.", w: 1200, h: 1500 },
  { img: inMehendi, t: "Mehendi", d: "Detail frames of henna, bangles and music nights.", w: 1200, h: 1500 },
  { img: inHero, t: "Muhurtham", d: "Every ritual documented without disturbing the priest.", w: 1920, h: 1200 },
  { img: inReception, t: "Reception", d: "Stage lighting, portraits and same-night teaser.", w: 1600, h: 1000 },
];

function Weddings() {
  return (
    <>
      <section className="relative h-[70vh] w-full overflow-hidden">
        <img
          src={inHero}
          alt="Indian wedding couple photographed in a candlelit mandap"
          width={1920}
          height={1200}
          className="slow-zoom absolute inset-0 h-full w-full object-cover"
        />
        <div className="veil absolute inset-0" />
        <div className="absolute inset-x-0 bottom-0 px-6 pb-12 md:px-12">
          <div className="mx-auto max-w-[1600px]">
            <p className="eyebrow">Wedding photography</p>
            <h1 className="mt-3 max-w-3xl font-display text-4xl leading-[1.02] md:text-6xl">
              Timeless wedding memories across{" "}
              <span className="italic gold-text">Karnataka & India</span>
            </h1>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/contact" className="btn-gold">
                Check my date
              </Link>
              <a
                href={waLink("Hi, I'd like a wedding photography quote.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-gold"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <TrustBar compact />

      <section className="px-6 py-14 md:px-12 md:py-20">
        <div className="mx-auto max-w-[1600px]">
          <p className="eyebrow">Every function, covered</p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {rituals.map((r) => (
              <article key={r.t} className="group">
                <div className="relative overflow-hidden">
                  <img
                    src={r.img}
                    alt={`${r.t} photography by Atelier Noir`}
                    width={r.w}
                    height={r.h}
                    loading="lazy"
                    className="h-[300px] w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                  />
                  <div className="veil absolute inset-0 opacity-80" />
                </div>
                <h2 className="mt-3 font-display text-2xl">{r.t}</h2>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{r.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-ink/60 px-6 py-14 md:px-12 md:py-20">
        <div className="mx-auto grid max-w-[1600px] gap-10 md:grid-cols-[1fr_1fr]">
          <div>
            <p className="eyebrow">What's included</p>
            <h2 className="mt-3 font-display text-3xl md:text-5xl">
              A crew that knows Indian weddings
            </h2>
            <ul className="mt-6 grid gap-2.5 text-sm text-muted-foreground sm:grid-cols-2">
              {[
                "Candid + traditional photographers",
                "4K cinematic film crew",
                "Licensed drone pilot",
                "Same-day highlight (on request)",
                "Premium lay-flat album",
                "Teaser in 48 hours",
                "Full gallery in 15–21 days",
                "Lifetime cloud backup",
              ].map((i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-primary">—</span>
                  {i}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs uppercase tracking-[0.2em] text-muted-foreground">
              We travel to: <span className="text-primary">{CITIES.join(" · ")}</span>
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/packages" className="btn-gold">
                View packages
              </Link>
              <a href={STUDIO.phoneHref} className="btn-outline-gold">
                Call {STUDIO.phone}
              </a>
            </div>
          </div>
          <img
            src={inDrone}
            alt="Aerial drone photograph of an Indian wedding mandap at night"
            width={1600}
            height={1000}
            loading="lazy"
            className="frame h-full w-full object-cover"
          />
        </div>
      </section>

      <section className="px-6 py-14 md:px-12 md:py-20">
        <div className="mx-auto max-w-[1600px]">
          <p className="eyebrow">Wedding pricing</p>
          <div className="mt-8 grid gap-3 md:grid-cols-4">
            {PACKAGES.map((p) => (
              <article
                key={p.name}
                className={`frame p-6 ${p.featured ? "border-primary/60" : ""}`}
              >
                <h3 className="font-display text-2xl">{p.name}</h3>
                <p className="mt-1 font-display text-3xl text-primary">{p.price}</p>
                <p className="mt-1 text-[0.62rem] uppercase tracking-[0.18em] text-muted-foreground">
                  {p.note}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
