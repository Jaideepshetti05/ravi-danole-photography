import { createFileRoute, Link } from "@tanstack/react-router";
import { PACKAGES, waLink, STUDIO, BOOKING_STEPS } from "@/lib/studio";
import inReception from "@/assets/in-reception.jpg";

export const Route = createFileRoute("/packages")({
  head: () => ({
    meta: [
      { title: "Wedding Photography Packages & Price in Bangalore | Ravi Danole Photography" },
      {
        name: "description",
        content:
          "Transparent wedding photography pricing in Bangalore — Silver ₹20,000, Gold ₹35,000, Platinum ₹60,000 and custom Luxury packages with drone, films and albums.",
      },
      { property: "og:title", content: "Photography Packages & Pricing — Ravi Danole Photography" },
      {
        property: "og:description",
        content:
          "Silver to Luxury wedding photography packages with clear inclusions and EMI-friendly payment terms.",
      },
      { property: "og:url", content: "/packages" },
    ],
    links: [{ rel: "canonical", href: "/packages" }],
  }),
  component: Packages,
});

const addOns = [
  { t: "Drone coverage", p: "₹15,000" },
  { t: "Pre-wedding shoot", p: "₹20,000" },
  { t: "Same-day highlight", p: "₹18,000" },
  { t: "Extra album (parents' copy)", p: "₹8,000" },
  { t: "Additional photographer", p: "₹10,000 / day" },
  { t: "Outstation travel & stay", p: "At actuals" },
];

const faqs = [
  { q: "How much advance is required to book?", a: "30% advance confirms your date. The balance is split between the event day and final delivery." },
  { q: "Do you travel outside Karnataka?", a: "Yes. We regularly shoot in Goa, Hyderabad, Chennai and Mumbai. Travel and stay are billed at actuals." },
  { q: "When will we get our photos?", a: "Teaser in 48 hours, full edited gallery in 15–21 days, albums in 30–45 days." },
  { q: "Can we customise a package?", a: "Absolutely. Tell us your functions and we'll build a quote around them on WhatsApp." },
  { q: "Do you accept UPI and bank transfer?", a: "Yes — UPI, bank transfer and cards. GST invoice provided on request." },
];

function Packages() {
  return (
    <>
      <section className="px-6 pt-32 pb-10 md:px-12 md:pt-40">
        <div className="mx-auto max-w-[1600px]">
          <p className="eyebrow">Transparent pricing · No hidden costs</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl leading-[1.02] md:text-6xl">
            Photography <span className="italic gold-text">packages & pricing</span>
          </h1>
          <p className="mt-3 max-w-xl text-sm text-muted-foreground">
            All prices in INR, inclusive of editing and online delivery. GST extra where
            applicable.
          </p>
        </div>
      </section>

      <section className="px-6 pb-14 md:px-12">
        <div className="mx-auto grid max-w-[1600px] gap-3 md:grid-cols-2 lg:grid-cols-4">
          {PACKAGES.map((p) => (
            <article
              key={p.name}
              className={`frame flex flex-col p-7 ${p.featured ? "border-primary/60" : ""}`}
            >
              {p.featured && (
                <span className="mb-3 inline-block w-fit border border-primary px-2 py-1 text-[0.55rem] uppercase tracking-[0.2em] text-primary">
                  Most booked
                </span>
              )}
              <h2 className="font-display text-3xl">{p.name}</h2>
              <p className="mt-1 font-display text-4xl text-primary">{p.price}</p>
              <p className="mt-1 text-[0.62rem] uppercase tracking-[0.18em] text-muted-foreground">
                {p.note}
              </p>
              <ul className="mt-6 flex-1 space-y-2.5 border-t border-border pt-6 text-sm text-muted-foreground">
                {p.includes.map((i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-primary">—</span>
                    <span>{i}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-7">
                <a
                  href={waLink(`Hi Ravi Danole Photography, I'm interested in the ${p.name} package.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={p.featured ? "btn-gold w-full text-center" : "btn-outline-gold w-full text-center"}
                >
                  Get this package
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-ink/60 px-6 py-14 md:px-12">
        <div className="mx-auto grid max-w-[1600px] gap-10 md:grid-cols-[1fr_1fr]">
          <div>
            <p className="eyebrow">Add-ons</p>
            <ul className="mt-6 divide-y divide-border border-y border-border text-sm">
              {addOns.map((a) => (
                <li key={a.t} className="flex items-center justify-between py-3">
                  <span className="text-muted-foreground">{a.t}</span>
                  <span className="text-primary">{a.p}</span>
                </li>
              ))}
            </ul>
          </div>
          <img
            src={inReception}
            alt="Indian wedding reception photographed under chandeliers"
            width={1600}
            height={1000}
            loading="lazy"
            className="frame h-full w-full object-cover"
          />
        </div>
      </section>

      <section className="px-6 py-14 md:px-12">
        <div className="mx-auto max-w-[1600px]">
          <p className="eyebrow">Booking process</p>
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

      <section className="border-t border-border px-6 py-14 md:px-12">
        <div className="mx-auto max-w-[1600px]">
          <p className="eyebrow">Frequently asked</p>
          <div className="mt-8 grid gap-x-10 gap-y-6 md:grid-cols-2">
            {faqs.map((f) => (
              <div key={f.q} className="border-t border-border pt-4">
                <h2 className="font-display text-xl text-primary">{f.q}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/contact" className="btn-gold">
              Get a custom quote
            </Link>
            <a href={STUDIO.phoneHref} className="btn-outline-gold">
              Call {STUDIO.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
