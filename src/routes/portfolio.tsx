import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import inHero from "@/assets/in-hero.jpg";
import inPreAsset from "@/assets/in-prewedding.jpg.asset.json";
import inHaldi from "@/assets/in-haldi.jpg";
import inMehendi from "@/assets/in-mehendi.jpg";
import inReception from "@/assets/in-reception.jpg";
import inDrone from "@/assets/in-drone.jpg";
import inMaternity from "@/assets/in-maternity.jpg";
import inBaby from "@/assets/in-baby.jpg";
import workProduct from "@/assets/work-product.jpg";
import workEditorial from "@/assets/work-editorial.jpg";
import workPortrait from "@/assets/work-portrait.jpg";
import studio from "@/assets/studio.jpg";
import { Lightbox, type GalleryItem } from "@/components/Lightbox";
import { CITIES } from "@/lib/studio";

const inPre = inPreAsset.url;

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio — Wedding & Pre Wedding Photography Bangalore" },
      {
        name: "description",
        content:
          "Browse wedding, pre-wedding, haldi, mehendi, reception, maternity, baby, corporate and drone photography galleries from across Karnataka and India.",
      },
      { property: "og:title", content: "Portfolio — Ravi Danole Photography Bangalore" },
      {
        property: "og:description",
        content:
          "Real Indian weddings, pre-wedding films and event galleries by Ravi Danole Photography.",
      },
      { property: "og:url", content: "/portfolio" },
    ],
    links: [{ rel: "canonical", href: "/portfolio" }],
  }),
  component: Portfolio,
});

type Work = GalleryItem & { category: string; story: string };

const works: Work[] = [
  { category: "Wedding", src: inHero, alt: "Bride and groom in a candlelit mandap", title: "Ananya & Karthik", meta: "Bangalore · Taj Yeshwantpur", story: "A three-day Kannadiga wedding with 900 guests and a midnight sangeet.", w: 1920, h: 1200 },
  { category: "Pre Wedding", src: inPre, alt: "Couple embracing by a misty lake in the Western Ghats", title: "Sneha & Rohit", meta: "Coorg · Lakeside Morning", story: "Soft monsoon light by the lake, shot at first light.", w: 1104, h: 1472 },
  { category: "Haldi", src: inHaldi, alt: "Bride laughing during haldi ceremony", title: "Meghana's Haldi", meta: "Mysore · Family Home", story: "Marigolds, turmeric and cousins who would not stay still.", w: 1200, h: 1500 },
  { category: "Mehendi", src: inMehendi, alt: "Bridal mehendi with gold bangles", title: "Divya's Mehendi", meta: "Bangalore · Whitefield", story: "Twelve hours of henna, dhol and detail frames.", w: 1200, h: 1500 },
  { category: "Reception", src: inReception, alt: "Reception stage under chandeliers", title: "Aishwarya & Nikhil", meta: "Mangalore · Ocean Pearl", story: "Grand stage lighting with a same-night highlight screening.", w: 1600, h: 1000 },
  { category: "Drone", src: inDrone, alt: "Aerial view of a lit wedding mandap at night", title: "Temple Venue Aerials", meta: "Udupi · Krishna Mutt Road", story: "Licensed night drone coverage of the mandap reveal.", w: 1600, h: 1000 },
  { category: "Maternity", src: inMaternity, alt: "Maternity portrait in a gold saree", title: "Waiting for You", meta: "Studio · Ugar Khurd", story: "A quiet studio sitting in gold silk, lit with a single source.", w: 1200, h: 1500 },
  { category: "Baby Shoot", src: inBaby, alt: "Mother holding her baby in a studio portrait", title: "Naming Day", meta: "Studio · Ugar Khurd", story: "Namakarana portraits with three generations of family.", w: 1200, h: 1500 },
  { category: "Engagement", src: workPortrait, alt: "Fine art engagement portrait", title: "The Ring Ceremony", meta: "Chennai · Hotel Ballroom", story: "Intimate engagement with 120 guests and stage portraits.", w: 1200, h: 1500 },
  { category: "Fashion", src: workEditorial, alt: "Editorial fashion photograph", title: "Label Lookbook", meta: "Bangalore · Studio", story: "Festive couture lookbook for a homegrown label.", w: 1200, h: 1500 },
  { category: "Product", src: workProduct, alt: "Gold watch on dark stone", title: "Jewellery Catalogue", meta: "Hyderabad · Brand Shoot", story: "Catalogue photography for a jewellery house.", w: 1200, h: 1500 },
  { category: "Corporate", src: studio, alt: "Studio interior with lighting", title: "Annual Conference", meta: "Bangalore · Tech Park", story: "Two-day conference coverage with same-evening delivery.", w: 1600, h: 1000 },
];

const categories = ["All", ...Array.from(new Set(works.map((w) => w.category)))];

function Portfolio() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? works : works.filter((w) => w.category === active);

  return (
    <>
      <section className="px-6 pt-32 pb-8 md:px-12 md:pt-40">
        <div className="mx-auto max-w-[1600px]">
          <p className="eyebrow">Real events · Real families</p>
          <h1 className="mt-3 font-display text-4xl leading-[1.02] md:text-6xl">
            Portfolio
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
            Weddings, pre-weddings and celebrations across{" "}
            <span className="text-primary">{CITIES.join(" · ")}</span>. Tap any frame to
            open the gallery view.
          </p>

          <div className="mt-7 flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setActive(c)}
                className={`border px-4 py-2 text-[0.62rem] uppercase tracking-[0.18em] transition-colors ${
                  active === c
                    ? "border-primary text-primary"
                    : "border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-16 md:px-12">
        <div className="mx-auto max-w-[1600px]">
          <Lightbox items={filtered} />

          <div className="mt-10 grid gap-3 md:grid-cols-3">
            {filtered.slice(0, 3).map((w) => (
              <article key={w.title} className="frame p-5">
                <p className="eyebrow !text-[0.6rem]">{w.category} · {w.meta}</p>
                <h2 className="mt-2 font-display text-2xl">{w.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{w.story}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
