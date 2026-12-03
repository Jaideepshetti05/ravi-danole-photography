import { createFileRoute, Link } from "@tanstack/react-router";
import { SERVICES, waLink, CITIES } from "@/lib/studio";
import inDrone from "@/assets/in-drone.jpg";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Photography Services in Bangalore — Wedding, Baby, Corporate | Ravi Danole Photography" },
      {
        name: "description",
        content:
          "Wedding, pre-wedding, engagement, haldi, mehendi, maternity, baby, birthday, corporate, product and drone photography in Bangalore with clear INR pricing.",
      },
      { property: "og:title", content: "Photography Services in Bangalore — Ravi Danole Photography" },
      {
        property: "og:description",
        content:
          "13 photography and cinematography services with prices, duration and deliverables.",
      },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: Services,
});

function Services() {
  return (
    <>
      <section className="px-6 pt-32 pb-10 md:px-12 md:pt-40">
        <div className="mx-auto max-w-[1600px]">
          <p className="eyebrow">Services</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl leading-[1.02] md:text-6xl">
            Every celebration, <span className="italic gold-text">professionally covered</span>
          </h1>
          <p className="mt-3 max-w-xl text-sm text-muted-foreground">
            Starting prices shown. Combine services for a package discount — we shoot across{" "}
            <span className="text-primary">{CITIES.join(", ")}</span>.
          </p>
        </div>
      </section>

      <section className="px-6 pb-14 md:px-12">
        <div className="mx-auto grid max-w-[1600px] gap-3 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <article key={s.name} className="frame flex flex-col p-6">
              <h2 className="font-display text-2xl">{s.name}</h2>
              <p className="mt-1 font-display text-2xl text-primary">{s.price}</p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                {s.desc}
              </p>
              <dl className="mt-5 space-y-1.5 border-t border-border pt-4 text-[0.68rem] uppercase tracking-[0.14em] text-muted-foreground">
                <div className="flex justify-between gap-3">
                  <dt>Duration</dt>
                  <dd className="text-foreground">{s.duration}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt>You get</dt>
                  <dd className="text-right text-foreground">{s.deliverables}</dd>
                </div>
              </dl>
              <div className="mt-5">
                <a
                  href={waLink(`Hi Ravi Danole Photography, I'd like a quote for ${s.name}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-gold w-full text-center !py-2.5"
                >
                  Enquire on WhatsApp
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden">
        <img
          src={inDrone}
          alt="Drone aerial photograph of an Indian wedding venue"
          width={1600}
          height={1000}
          loading="lazy"
          className="h-[44vh] w-full object-cover md:h-[58vh]"
        />
        <div className="veil absolute inset-0" />
        <div className="absolute inset-0 flex items-center justify-center px-6 text-center">
          <div>
            <p className="eyebrow">Not sure what you need?</p>
            <h2 className="mt-3 font-display text-3xl md:text-5xl">
              We'll build a package around your functions
            </h2>
            <div className="mt-6">
              <Link to="/contact" className="btn-gold">
                Get a custom quote
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
