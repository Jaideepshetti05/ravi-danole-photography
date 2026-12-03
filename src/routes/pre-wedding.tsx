import { createFileRoute, Link } from "@tanstack/react-router";
import inPreAsset from "@/assets/in-prewedding.jpg.asset.json";
import inMehendi from "@/assets/in-mehendi.jpg";
import inHero from "@/assets/in-hero.jpg";
import { waLink } from "@/lib/studio";

const inPre = inPreAsset.url;

export const Route = createFileRoute("/pre-wedding")({
  head: () => ({
    meta: [
      { title: "Pre Wedding Photography Bangalore | Coorg, Goa & Hampi Shoots" },
      {
        name: "description",
        content:
          "Cinematic pre-wedding and engagement photography from Bangalore. Coorg, Goa, Hampi, Mysore and rooftop city shoots from ₹20,000 with reels included.",
      },
      { property: "og:title", content: "Pre Wedding Photography Bangalore — Ravi Danole Photography" },
      {
        property: "og:description",
        content:
          "Story-led pre-wedding shoots in Coorg, Goa, Hampi and Bangalore, with cinematic reels.",
      },
      { property: "og:url", content: "/pre-wedding" },
    ],
    links: [{ rel: "canonical", href: "/pre-wedding" }],
  }),
  component: PreWedding,
});

const locations = [
  { t: "Coorg", d: "Coffee estates, misty hills and golden-hour trails." },
  { t: "Goa", d: "Beaches, Portuguese lanes and sunset promises." },
  { t: "Hampi", d: "Boulders and ruins for a dramatic, timeless mood." },
  { t: "Mysore", d: "Palaces, Lalitha Mahal lawns and heritage streets." },
  { t: "Bangalore", d: "Rooftops, Nandi Hills sunrise and studio sets." },
  { t: "Udupi & Mangalore", d: "Temple towns and quiet coastal evenings." },
];

function PreWedding() {
  return (
    <>
      <section className="relative h-[68vh] w-full overflow-hidden">
        <img
          src={inPre}
          alt="Indian couple embracing during a pre-wedding shoot by a misty lake in the Western Ghats"
          width={1400}
          height={1000}
          className="slow-zoom absolute inset-0 h-full w-full object-cover"
        />
        <div className="veil absolute inset-0" />
        <div className="absolute inset-x-0 bottom-0 px-6 pb-12 md:px-12">
          <div className="mx-auto max-w-[1600px]">
            <p className="eyebrow">Pre wedding & engagement</p>
            <h1 className="mt-3 max-w-3xl font-display text-4xl leading-[1.02] md:text-6xl">
              Your love story, <span className="italic gold-text">shot like a film</span>
            </h1>
            <p className="mt-4 max-w-lg text-sm text-muted-foreground">
              From ₹20,000 · one day · 80 edited photos + a cinematic reel.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/contact" className="btn-gold">
                Plan my shoot
              </Link>
              <a
                href={waLink("Hi, I'd like to plan a pre-wedding shoot.")}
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

      <section className="px-6 py-14 md:px-12 md:py-20">
        <div className="mx-auto max-w-[1600px]">
          <p className="eyebrow">Popular locations</p>
          <div className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {locations.map((l) => (
              <div key={l.t} className="border-t border-border pt-4">
                <h2 className="font-display text-2xl text-primary">{l.t}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{l.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-px bg-border md:grid-cols-2">
        <img
          src={inMehendi}
          alt="Close-up of bridal mehendi with gold bangles"
          width={1200}
          height={1500}
          loading="lazy"
          className="h-[52vh] w-full object-cover"
        />
        <div className="flex flex-col justify-center bg-background px-6 py-12 md:px-12">
          <p className="eyebrow">What you get</p>
          <ul className="mt-5 space-y-2.5 text-sm text-muted-foreground">
            {[
              "Location scouting & shot planning",
              "Outfit and styling guidance",
              "1 full day of shooting, 2 locations",
              "80 hand-retouched photos",
              "One 30–60s cinematic reel",
              "Save-the-date video (add-on)",
              "Delivery in 10 days",
            ].map((i) => (
              <li key={i} className="flex gap-2">
                <span className="text-primary">—</span>
                {i}
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/packages" className="btn-gold">
              See pricing
            </Link>
            <Link to="/portfolio" className="btn-outline-gold">
              View gallery
            </Link>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden">
        <img
          src={inHero}
          alt="Indian wedding couple in traditional attire"
          width={1920}
          height={1200}
          loading="lazy"
          className="h-[40vh] w-full object-cover md:h-[52vh]"
        />
        <div className="veil absolute inset-0" />
        <div className="absolute inset-0 flex items-center justify-center px-6 text-center">
          <div>
            <h2 className="font-display text-3xl md:text-5xl">
              Book pre-wedding + wedding together and save 15%
            </h2>
            <div className="mt-6">
              <Link to="/contact" className="btn-gold">
                Get combined quote
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
