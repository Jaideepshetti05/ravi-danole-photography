import { createFileRoute, Link } from "@tanstack/react-router";
import studio from "@/assets/studio.jpg";
import inHaldi from "@/assets/in-haldi.jpg";
import { STUDIO, WHY_US, CITIES } from "@/lib/studio";
import { TrustBar } from "@/components/TrustBar";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Atelier Noir — Photography Studio in Indiranagar, Bangalore" },
      {
        name: "description",
        content:
          "Atelier Noir Studios is a Bangalore-based photography team with 10+ years and 1000+ Indian weddings and events covered across Karnataka and India.",
      },
      { property: "og:title", content: "About Atelier Noir Studios, Bangalore" },
      {
        property: "og:description",
        content:
          "A Bengaluru photography studio documenting Indian weddings, families and brands since 2014.",
      },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

const team = [
  { n: "Aravind Rao", r: "Founder & Lead Photographer", d: "Shoots candid; 600+ weddings across South India." },
  { n: "Nisha Menon", r: "Creative Director", d: "Plans every ritual, styling and album layout." },
  { n: "Vikram Shetty", r: "Cinematographer", d: "4K films, sync sound and story-led edits." },
  { n: "Tejas Kumar", r: "Drone Pilot & Editor", d: "DGCA-licensed pilot and colour grading lead." },
];

function About() {
  return (
    <>
      <section className="px-6 pt-32 pb-10 md:px-12 md:pt-40">
        <div className="mx-auto grid max-w-[1600px] gap-12 md:grid-cols-[1fr_1fr]">
          <div>
            <p className="eyebrow">About the studio</p>
            <h1 className="mt-3 font-display text-4xl leading-[1.02] md:text-6xl">
              A Bengaluru studio built on{" "}
              <span className="italic gold-text">family stories</span>
            </h1>
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
              We started in 2014 with one camera and a Kannadiga wedding in Malleshwaram.
              Ten years later, our team of photographers, cinematographers and editors has
              covered more than a thousand events — from intimate namakarana ceremonies to
              three-day destination weddings in Goa and Udaipur.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              We know how Indian functions run: the muhurtham that shifts by an hour, the
              aunties who must be in the frame, the vidaai that needs distance and respect.
              That knowledge is why families trust us with the only version of the day they
              will ever have.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/portfolio" className="btn-gold">
                See our work
              </Link>
              <Link to="/contact" className="btn-outline-gold">
                Visit the studio
              </Link>
            </div>
          </div>
          <img
            src={studio}
            alt="Atelier Noir photography studio interior in Indiranagar, Bangalore"
            width={1600}
            height={1000}
            loading="lazy"
            className="frame h-full w-full object-cover"
          />
        </div>
      </section>

      <TrustBar />

      <section className="px-6 py-14 md:px-12">
        <div className="mx-auto max-w-[1600px]">
          <p className="eyebrow">The team</p>
          <div className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((t) => (
              <div key={t.n} className="border-t border-border pt-4">
                <h2 className="font-display text-2xl">{t.n}</h2>
                <p className="mt-1 text-[0.62rem] uppercase tracking-[0.2em] text-primary">
                  {t.r}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-ink/60 px-6 py-14 md:px-12">
        <div className="mx-auto grid max-w-[1600px] gap-10 md:grid-cols-[1fr_1fr]">
          <img
            src={inHaldi}
            alt="Haldi ceremony candid photograph"
            width={1200}
            height={1500}
            loading="lazy"
            className="frame h-full w-full object-cover"
          />
          <div>
            <p className="eyebrow">Why families choose us</p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {WHY_US.map((w) => (
                <div key={w.t}>
                  <h3 className="font-display text-xl text-primary">{w.t}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{w.d}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Studio: <span className="text-foreground">{STUDIO.address}</span>
            </p>
            <p className="mt-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
              We travel to: <span className="text-primary">{CITIES.join(" · ")}</span>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
