import { createFileRoute, Link } from "@tanstack/react-router";
import hero from "@/assets/hero.jpg";
import workWedding from "@/assets/work-wedding.jpg";
import workPortrait from "@/assets/work-portrait.jpg";
import workEditorial from "@/assets/work-editorial.jpg";
import workProduct from "@/assets/work-product.jpg";
import studio from "@/assets/studio.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Atelier Noir — Luxury Photography Studio" },
      {
        name: "description",
        content:
          "Cinematic wedding, portrait and commercial photography. A luxury studio crafting timeless images in light and shadow.",
      },
      { property: "og:title", content: "Atelier Noir — Luxury Photography Studio" },
      {
        property: "og:description",
        content:
          "Cinematic wedding, portrait and commercial photography. A luxury studio crafting timeless images in light and shadow.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <section className="relative h-screen w-full overflow-hidden">
        <img
          src={hero}
          alt="Bride in silk gown standing in a dark marble hall lit by a single shaft of light"
          width={1920}
          height={1200}
          className="slow-zoom absolute inset-0 h-full w-full object-cover"
        />
        <div className="veil absolute inset-0" />
        <div className="absolute inset-x-0 bottom-0 px-6 pb-20 md:px-12 md:pb-28">
          <div className="mx-auto max-w-[1600px] reveal">
            <p className="eyebrow">Est. 2009 — Weddings · Portraiture · Commercial</p>
            <h1 className="mt-8 max-w-4xl font-display text-5xl leading-[0.95] sm:text-7xl md:text-8xl">
              Light, held still
              <span className="block italic gold-text">for a lifetime.</span>
            </h1>
            <p className="mt-8 max-w-md text-sm leading-relaxed text-muted-foreground">
              A small studio, a long obsession: photographs made with cinematic
              restraint and printed to outlive us.
            </p>
            <div className="mt-12">
              <Link to="/portfolio" className="btn-gold">
                View the work
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-28 md:px-12 md:py-40">
        <div className="mx-auto grid max-w-[1600px] gap-16 md:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="eyebrow">Selected work</p>
            <div className="rule-gold mt-6" />
          </div>
          <p className="font-display text-3xl leading-snug md:text-4xl">
            We photograph fewer commissions each year, so that every frame carries
            the same weight — considered light, patient direction, and prints made
            on paper worth keeping.
          </p>
        </div>
      </section>

      <section className="relative h-[70vh] w-full overflow-hidden md:h-[92vh]">
        <img
          src={workWedding}
          alt="Couple silhouetted in a candlelit stone chapel"
          width={1600}
          height={1000}
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <div className="veil absolute inset-0" />
        <div className="absolute bottom-10 left-6 md:bottom-16 md:left-12">
          <p className="eyebrow">Chapter I</p>
          <h2 className="mt-3 font-display text-4xl italic md:text-6xl">Weddings</h2>
        </div>
      </section>

      <section className="grid gap-px bg-border md:grid-cols-2">
        <figure className="relative bg-background">
          <img
            src={workPortrait}
            alt="Black and white fine art portrait with dramatic side light"
            width={1200}
            height={1500}
            loading="lazy"
            className="h-full w-full object-cover"
          />
          <figcaption className="absolute bottom-8 left-8">
            <p className="eyebrow">Chapter II</p>
            <h2 className="mt-2 font-display text-3xl italic md:text-5xl">Portraiture</h2>
          </figcaption>
        </figure>
        <figure className="relative bg-background">
          <img
            src={workEditorial}
            alt="Editorial fashion photograph of a model in flowing dark fabric"
            width={1200}
            height={1500}
            loading="lazy"
            className="h-full w-full object-cover"
          />
          <figcaption className="absolute bottom-8 left-8">
            <p className="eyebrow">Chapter III</p>
            <h2 className="mt-2 font-display text-3xl italic md:text-5xl">Editorial</h2>
          </figcaption>
        </figure>
      </section>

      <section className="px-6 py-28 md:px-12 md:py-40">
        <div className="mx-auto grid max-w-[1600px] items-center gap-16 md:grid-cols-2">
          <img
            src={workProduct}
            alt="Gold mechanical watch on dark stone under dramatic rim light"
            width={1200}
            height={1500}
            loading="lazy"
            className="frame h-full w-full object-cover"
          />
          <div>
            <p className="eyebrow">Chapter IV</p>
            <h2 className="mt-6 font-display text-4xl leading-tight md:text-6xl">
              Commercial work for houses that measure in decades
            </h2>
            <p className="mt-8 max-w-md text-sm leading-relaxed text-muted-foreground">
              Jewellery, horology, couture and interiors — photographed in the
              studio with controlled light, tethered capture and colour managed to
              print standards.
            </p>
            <div className="mt-10">
              <Link to="/services" className="btn-outline-gold">
                Services &amp; investment
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden">
        <img
          src={studio}
          alt="Dark minimalist photography studio with softbox and camera on tripod"
          width={1600}
          height={1000}
          loading="lazy"
          className="h-[60vh] w-full object-cover md:h-[80vh]"
        />
        <div className="veil absolute inset-0" />
        <div className="absolute inset-0 flex items-center justify-center px-6 text-center">
          <div className="max-w-2xl">
            <p className="eyebrow">The invitation</p>
            <h2 className="mt-6 font-display text-4xl leading-tight md:text-6xl">
              A limited number of commissions each season
            </h2>
            <div className="mt-12">
              <Link to="/contact" className="btn-gold">
                Begin your enquiry
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
