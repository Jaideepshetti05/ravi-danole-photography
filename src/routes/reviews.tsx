import { createFileRoute, Link } from "@tanstack/react-router";
import { REVIEWS, TRUST, waLink } from "@/lib/studio";
import { TrustBar } from "@/components/TrustBar";

export const Route = createFileRoute("/reviews")({
  head: () => ({
    meta: [
      { title: "Client Reviews — Wedding Photographer Bangalore | Atelier Noir" },
      {
        name: "description",
        content:
          "Read 500+ client reviews for Atelier Noir Studios — 4.9★ on Google for wedding, pre-wedding and event photography across Bangalore and Karnataka.",
      },
      { property: "og:title", content: "Client Reviews — Atelier Noir Studios" },
      {
        property: "og:description",
        content: "4.9★ Google rating from 500+ couples across Karnataka and India.",
      },
      { property: "og:url", content: "/reviews" },
    ],
    links: [{ rel: "canonical", href: "/reviews" }],
  }),
  component: Reviews,
});

function Reviews() {
  return (
    <>
      <section className="px-6 pt-32 pb-10 md:px-12 md:pt-40">
        <div className="mx-auto max-w-[1600px]">
          <p className="eyebrow">4.9 ★ on Google · 500+ reviews</p>
          <h1 className="mt-3 font-display text-4xl leading-[1.02] md:text-6xl">
            What our <span className="italic gold-text">couples say</span>
          </h1>
        </div>
      </section>

      <TrustBar />

      <section className="px-6 py-14 md:px-12">
        <div className="mx-auto grid max-w-[1600px] gap-3 md:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.map((r) => (
            <blockquote key={r.name} className="frame flex flex-col p-7">
              <p className="text-primary">{"★".repeat(r.stars)}</p>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                “{r.text}”
              </p>
              <footer className="mt-6 border-t border-border pt-4 text-[0.62rem] uppercase tracking-[0.2em]">
                <span className="text-foreground">{r.name}</span>
                <span className="text-muted-foreground">
                  {" "}
                  · {r.event} · {r.city}
                </span>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="border-t border-border px-6 py-14 text-center md:px-12">
        <div className="mx-auto max-w-2xl">
          <p className="eyebrow">
            {TRUST[1].value} couples trusted us with their biggest day
          </p>
          <h2 className="mt-3 font-display text-3xl md:text-5xl">
            Let's talk about yours
          </h2>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a
              href={waLink("Hi Atelier Noir, I read your reviews and want a quote.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold"
            >
              WhatsApp us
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
