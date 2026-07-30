import { createFileRoute, Link } from "@tanstack/react-router";
import inHero from "@/assets/in-hero.jpg";
import inPre from "@/assets/in-prewedding.jpg";
import inHaldi from "@/assets/in-haldi.jpg";
import inMehendi from "@/assets/in-mehendi.jpg";
import inReception from "@/assets/in-reception.jpg";
import inDrone from "@/assets/in-drone.jpg";
import inMaternity from "@/assets/in-maternity.jpg";
import inBaby from "@/assets/in-baby.jpg";
import { TrustBar } from "@/components/TrustBar";
import {
  STUDIO,
  waLink,
  PACKAGES,
  REVIEWS,
  WHY_US,
  BOOKING_STEPS,
  CITIES,
} from "@/lib/studio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Wedding Photographer in Bangalore | Atelier Noir Studios" },
      {
        name: "description",
        content:
          "Award-winning wedding photographer in Bangalore. Cinematic wedding films, pre-wedding shoots and drone coverage across Karnataka & India. Packages from ₹25,000.",
      },
      { property: "og:title", content: "Wedding Photographer in Bangalore | Atelier Noir" },
      {
        property: "og:description",
        content:
          "Cinematic wedding, pre-wedding and event photography across Bangalore, Mysore, Coorg and Goa. 500+ happy couples, 4.9 Google rating.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "Atelier Noir Studios",
          image: "https://photo-pro-place.lovable.app/favicon.ico",
          telephone: STUDIO.phone,
          address: {
            "@type": "PostalAddress",
            streetAddress: "Prestige Arcade, 100 Feet Road, Indiranagar",
            addressLocality: "Bengaluru",
            addressRegion: "Karnataka",
            addressCountry: "IN",
          },
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.9",
            reviewCount: "500",
          },
          priceRange: "₹₹₹",
        }),
      },
    ],
  }),
  component: Home,
});

const categories = [
  { img: inHero, title: "Wedding", meta: "Bangalore · Taj Yeshwantpur", h: 1200, w: 1920 },
  { img: inPre, title: "Pre Wedding", meta: "Coorg · Estate Trails", h: 1000, w: 1400 },
  { img: inHaldi, title: "Haldi", meta: "Mysore · Home Ceremony", h: 1500, w: 1200 },
  { img: inMehendi, title: "Mehendi", meta: "Bangalore · Whitefield", h: 1500, w: 1200 },
  { img: inReception, title: "Reception", meta: "Mangalore · Ocean Pearl", h: 1000, w: 1600 },
  { img: inDrone, title: "Drone", meta: "Udupi · Temple Venue", h: 1000, w: 1600 },
  { img: inMaternity, title: "Maternity", meta: "Studio · Indiranagar", h: 1500, w: 1200 },
  { img: inBaby, title: "Baby & Naming", meta: "Studio · Indiranagar", h: 1500, w: 1200 },
];

function Home() {
  return (
    <>
      <section className="relative h-[92vh] w-full overflow-hidden">
        <img
          src={inHero}
          alt="Indian bride in red lehenga and groom in ivory sherwani in a candlelit mandap"
          width={1920}
          height={1200}
          className="slow-zoom absolute inset-0 h-full w-full object-cover"
        />
        <div className="veil absolute inset-0" />
        <div className="absolute inset-x-0 bottom-0 px-6 pb-12 md:px-12 md:pb-16">
          <div className="mx-auto max-w-[1600px] reveal">
            <p className="eyebrow">★★★★★ 4.9 Google Rating · Bengaluru · Since 2014</p>
            <h1 className="mt-4 max-w-4xl font-display text-4xl leading-[1.02] sm:text-6xl md:text-7xl">
              Capturing every emotion,
              <span className="block italic gold-text">one frame at a time.</span>
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">
              Creating timeless wedding memories across Karnataka & India — candid
              photography, 4K cinematic films and drone coverage.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/contact" className="btn-gold">
                Book Now
              </Link>
              <a
                href={waLink("Hi Atelier Noir, I want to check your availability.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-gold"
              >
                WhatsApp
              </a>
              <a href={STUDIO.phoneHref} className="btn-outline-gold">
                Call Now
              </a>
            </div>
          </div>
        </div>
      </section>

      <TrustBar />

      {/* Categories */}
      <section className="px-6 py-14 md:px-12 md:py-20">
        <div className="mx-auto max-w-[1600px]">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">What we shoot</p>
              <h2 className="mt-3 font-display text-3xl md:text-5xl">
                Every ritual, <span className="italic gold-text">beautifully covered</span>
              </h2>
            </div>
            <Link to="/portfolio" className="btn-outline-gold !py-2.5">
              View full portfolio
            </Link>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((c) => (
              <Link
                key={c.title}
                to="/portfolio"
                className="group relative overflow-hidden"
              >
                <img
                  src={c.img}
                  alt={`${c.title} photography — ${c.meta}`}
                  width={c.w}
                  height={c.h}
                  loading="lazy"
                  className="h-[260px] w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
                />
                <div className="veil absolute inset-0 opacity-90" />
                <div className="absolute bottom-4 left-4">
                  <p className="eyebrow !text-[0.58rem]">{c.meta}</p>
                  <h3 className="mt-1 font-display text-2xl italic">{c.title}</h3>
                </div>
              </Link>
            ))}
          </div>

          <p className="mt-6 text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Popular locations:{" "}
            <span className="text-primary">{CITIES.join(" · ")}</span>
          </p>
        </div>
      </section>

      {/* Packages preview */}
      <section className="border-y border-border bg-ink/60 px-6 py-14 md:px-12 md:py-20">
        <div className="mx-auto max-w-[1600px]">
          <p className="eyebrow">Transparent pricing</p>
          <h2 className="mt-3 font-display text-3xl md:text-5xl">
            Packages starting at <span className="gold-text">₹25,000</span>
          </h2>
          <div className="mt-8 grid gap-3 md:grid-cols-4">
            {PACKAGES.map((p) => (
              <article
                key={p.name}
                className={`frame flex flex-col p-6 ${p.featured ? "border-primary/60" : ""}`}
              >
                <h3 className="font-display text-2xl">{p.name}</h3>
                <p className="mt-1 font-display text-3xl text-primary">{p.price}</p>
                <p className="mt-1 text-[0.62rem] uppercase tracking-[0.18em] text-muted-foreground">
                  {p.note}
                </p>
                <ul className="mt-5 space-y-2 border-t border-border pt-5 text-sm text-muted-foreground">
                  {p.includes.slice(0, 4).map((i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-primary">—</span>
                      <span>{i}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <Link
                    to="/packages"
                    className={p.featured ? "btn-gold !py-2.5" : "btn-outline-gold !py-2.5"}
                  >
                    See inclusions
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="px-6 py-14 md:px-12 md:py-20">
        <div className="mx-auto max-w-[1600px]">
          <p className="eyebrow">Why couples choose us</p>
          <div className="mt-8 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_US.map((w) => (
              <div key={w.t} className="border-t border-border pt-4">
                <h3 className="font-display text-xl text-primary">{w.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{w.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cinematic strip */}
      <section className="relative overflow-hidden">
        <img
          src={inReception}
          alt="Indian wedding reception under gold chandeliers"
          width={1600}
          height={1000}
          loading="lazy"
          className="h-[48vh] w-full object-cover md:h-[62vh]"
        />
        <div className="veil absolute inset-0" />
        <div className="absolute inset-0 flex items-center px-6 md:px-12">
          <div className="mx-auto w-full max-w-[1600px]">
            <p className="eyebrow">Cinematic wedding films</p>
            <h2 className="mt-3 max-w-2xl font-display text-3xl leading-tight md:text-5xl">
              4K films, teasers in 48 hours and reels your family will re-watch
            </h2>
            <div className="mt-6">
              <Link to="/services" className="btn-gold">
                Explore services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="px-6 py-14 md:px-12 md:py-20">
        <div className="mx-auto max-w-[1600px]">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">4.9 ★ on Google · 500+ couples</p>
              <h2 className="mt-3 font-display text-3xl md:text-5xl">Client stories</h2>
            </div>
            <Link to="/reviews" className="btn-outline-gold !py-2.5">
              All reviews
            </Link>
          </div>
          <div className="mt-8 grid gap-3 md:grid-cols-3">
            {REVIEWS.slice(0, 3).map((r) => (
              <blockquote key={r.name} className="frame p-6">
                <p className="text-primary">{"★".repeat(r.stars)}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  “{r.text}”
                </p>
                <footer className="mt-5 border-t border-border pt-4 text-[0.62rem] uppercase tracking-[0.2em]">
                  <span className="text-foreground">{r.name}</span>
                  <span className="text-muted-foreground"> · {r.event} · {r.city}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Booking process */}
      <section className="border-y border-border bg-ink/60 px-6 py-14 md:px-12 md:py-20">
        <div className="mx-auto max-w-[1600px]">
          <p className="eyebrow">How booking works</p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
            {BOOKING_STEPS.map((s) => (
              <div key={s.n} className="border-t border-primary/40 pt-4">
                <p className="font-display text-3xl text-primary/70">{s.n}</p>
                <h3 className="mt-2 font-display text-xl">{s.t}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram / reels */}
      <section className="px-6 py-14 md:px-12 md:py-20">
        <div className="mx-auto max-w-[1600px]">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">@ateliernoir.in</p>
              <h2 className="mt-3 font-display text-3xl md:text-5xl">
                Latest reels & behind the scenes
              </h2>
            </div>
            <a
              href={STUDIO.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-gold !py-2.5"
            >
              Follow on Instagram
            </a>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-2 md:grid-cols-4">
            {[inPre, inHaldi, inMehendi, inDrone].map((img, i) => (
              <a
                key={i}
                href={STUDIO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative overflow-hidden"
              >
                <img
                  src={img}
                  alt="Instagram reel thumbnail from Atelier Noir"
                  width={1200}
                  height={1500}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute bottom-3 left-3 text-[0.6rem] uppercase tracking-[0.2em] text-primary">
                  Reel
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border px-6 py-16 text-center md:px-12">
        <div className="mx-auto max-w-2xl">
          <p className="eyebrow">Dates fill fast in wedding season</p>
          <h2 className="mt-3 font-display text-3xl md:text-5xl">
            Check your date in 60 seconds
          </h2>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a
              href={waLink("Hi Atelier Noir, please check availability for my wedding date.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold"
            >
              WhatsApp Now
            </a>
            <Link to="/contact" className="btn-outline-gold">
              Enquiry form
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
