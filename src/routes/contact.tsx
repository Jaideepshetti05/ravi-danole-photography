import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import hero from "@/assets/hero.jpg";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Enquire — Atelier Noir Photography Studio" },
      {
        name: "description",
        content:
          "Begin a photography commission with Atelier Noir. Share your date, location and vision to check studio availability.",
      },
      { property: "og:title", content: "Enquire — Atelier Noir Photography Studio" },
      {
        property: "og:description",
        content:
          "Begin a photography commission with Atelier Noir — share your date, location and vision.",
      },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <>
      <section className="px-6 pt-40 pb-24 md:px-12 md:pt-56">
        <div className="mx-auto grid max-w-[1600px] gap-20 md:grid-cols-[1fr_1fr]">
          <div>
            <p className="eyebrow">Enquire</p>
            <h1 className="mt-8 font-display text-5xl leading-[0.95] md:text-7xl">
              Begin the
              <span className="block italic gold-text">commission.</span>
            </h1>
            <p className="mt-10 max-w-md text-sm leading-relaxed text-muted-foreground">
              Tell us the date and the place. We reply to every enquiry within two
              working days with availability and a full collection guide.
            </p>

            <dl className="mt-14 space-y-8 border-t border-border pt-10 text-sm">
              <div>
                <dt className="eyebrow">Studio</dt>
                <dd className="mt-2 text-muted-foreground">
                  18 Rue Volney, Second Floor — by appointment, Tue – Sat
                </dd>
              </div>
              <div>
                <dt className="eyebrow">Direct</dt>
                <dd className="mt-2 text-muted-foreground">
                  studio@ateliernoir.example · +1 (212) 555 0148
                </dd>
              </div>
            </dl>

            <img
              src={hero}
              alt="Bride photographed in a dark marble hall"
              width={1920}
              height={1200}
              loading="lazy"
              className="frame mt-14 hidden w-full object-cover md:block"
            />
          </div>

          <div className="frame p-10 md:p-14">
            {sent ? (
              <div className="py-16 text-center">
                <p className="eyebrow">Received</p>
                <h2 className="mt-6 font-display text-4xl italic">Thank you.</h2>
                <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
                  Your enquiry is with the studio. We'll respond within two working
                  days.
                </p>
              </div>
            ) : (
              <form
                className="space-y-10"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
              >
                <div className="grid gap-10 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="eyebrow">
                      Full name
                    </label>
                    <input id="name" name="name" required className="field mt-4" />
                  </div>
                  <div>
                    <label htmlFor="email" className="eyebrow">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      className="field mt-4"
                    />
                  </div>
                </div>

                <div className="grid gap-10 sm:grid-cols-2">
                  <div>
                    <label htmlFor="type" className="eyebrow">
                      Commission
                    </label>
                    <select id="type" name="type" className="field mt-4">
                      <option>Wedding</option>
                      <option>Portrait sitting</option>
                      <option>Commercial / brand</option>
                      <option>Something else</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="date" className="eyebrow">
                      Preferred date
                    </label>
                    <input id="date" name="date" type="date" className="field mt-4" />
                  </div>
                </div>

                <div>
                  <label htmlFor="location" className="eyebrow">
                    Location
                  </label>
                  <input id="location" name="location" className="field mt-4" />
                </div>

                <div>
                  <label htmlFor="message" className="eyebrow">
                    Tell us about it
                  </label>
                  <textarea id="message" name="message" rows={4} className="field mt-4" />
                </div>

                <button type="submit" className="btn-gold w-full">
                  Send enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
