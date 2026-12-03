import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { STUDIO, waLink, SERVICES, CITIES } from "@/lib/studio";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Book — Wedding Photographer Bangalore | Ravi Danole Photography" },
      {
        name: "description",
        content:
          "Check your wedding date with Ravi Danole Photography, Ugar Khurd, Belagavi. Call, WhatsApp or send an enquiry — we reply within an hour, 9 AM to 9 PM.",
      },
      { property: "og:title", content: "Contact Ravi Danole Photography, Bangalore" },
      {
        property: "og:description",
        content:
          "Call, WhatsApp or enquire online to check availability for your wedding date.",
      },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

const budgets = [
  "Below ₹25,000",
  "₹25,000 – ₹50,000",
  "₹50,000 – ₹1,00,000",
  "Above ₹1,00,000",
  "Not decided yet",
];

function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    eventType: SERVICES[0].name,
    date: "",
    city: CITIES[0],
    venue: "",
    budget: budgets[1],
    message: "",
  });

  const set = (k: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const summary = `New enquiry
Name: ${form.name}
Phone: ${form.phone}
Email: ${form.email}
Event: ${form.eventType}
Date: ${form.date}
City: ${form.city}
Venue: ${form.venue}
Budget: ${form.budget}
Details: ${form.message}`;

  return (
    <>
      <section className="px-6 pt-32 pb-16 md:px-12 md:pt-40">
        <div className="mx-auto grid max-w-[1600px] gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <p className="eyebrow">Book your date</p>
            <h1 className="mt-3 font-display text-4xl leading-[1.02] md:text-6xl">
              Let's check your <span className="italic gold-text">date.</span>
            </h1>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
              Call or WhatsApp for the fastest reply — usually within an hour between 9 AM
              and 9 PM, all days.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href={STUDIO.phoneHref} className="btn-gold">
                Call {STUDIO.phone}
              </a>
              <a
                href={waLink("Hi Ravi Danole Photography, I want to check availability for my date.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-gold"
              >
                WhatsApp
              </a>
            </div>

            <dl className="mt-10 space-y-6 border-t border-border pt-8 text-sm">
              <div>
                <dt className="eyebrow">Studio</dt>
                <dd className="mt-1.5 text-muted-foreground">{STUDIO.address}</dd>
              </div>
              <div>
                <dt className="eyebrow">Hours</dt>
                <dd className="mt-1.5 text-muted-foreground">{STUDIO.hours}</dd>
              </div>
              <div>
                <dt className="eyebrow">Email</dt>
                <dd className="mt-1.5 text-muted-foreground"><a href={`mailto:${STUDIO.email}`} className="hover:text-primary">{STUDIO.email}</a></dd>
              </div>
            </dl>

            <iframe
              title="Ravi Danole Photography location on Google Maps"
              src={STUDIO.mapsEmbed}
              loading="lazy"
              className="frame mt-8 h-[280px] w-full"
            />
          </div>

          <div className="frame p-7 md:p-10">
            {sent ? (
              <div className="py-16 text-center">
                <p className="eyebrow">Received</p>
                <h2 className="mt-4 font-display text-4xl italic">Thank you!</h2>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  Our team will call you shortly. For an instant reply, send the same
                  details on WhatsApp.
                </p>
                <a
                  href={waLink(summary)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold mt-7 inline-block"
                >
                  Send on WhatsApp
                </a>
              </div>
            ) : (
              <form
                className="space-y-6"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
              >
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="eyebrow">
                      Full name*
                    </label>
                    <input
                      id="name"
                      required
                      maxLength={100}
                      value={form.name}
                      onChange={set("name")}
                      className="field mt-3"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="eyebrow">
                      Mobile / WhatsApp*
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      required
                      pattern="[0-9+ ]{10,15}"
                      maxLength={15}
                      placeholder="+91 9XXXX XXXXX"
                      value={form.phone}
                      onChange={set("phone")}
                      className="field mt-3"
                    />
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="email" className="eyebrow">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      maxLength={255}
                      value={form.email}
                      onChange={set("email")}
                      className="field mt-3"
                    />
                  </div>
                  <div>
                    <label htmlFor="eventType" className="eyebrow">
                      Event type
                    </label>
                    <select
                      id="eventType"
                      value={form.eventType}
                      onChange={set("eventType")}
                      className="field mt-3"
                    >
                      {SERVICES.map((s) => (
                        <option key={s.name}>{s.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="date" className="eyebrow">
                      Event date
                    </label>
                    <input
                      id="date"
                      type="date"
                      value={form.date}
                      onChange={set("date")}
                      className="field mt-3"
                    />
                  </div>
                  <div>
                    <label htmlFor="city" className="eyebrow">
                      City
                    </label>
                    <select id="city" value={form.city} onChange={set("city")} className="field mt-3">
                      {CITIES.map((c) => (
                        <option key={c}>{c}</option>
                      ))}
                      <option>Other</option>
                    </select>
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="venue" className="eyebrow">
                      Venue / location
                    </label>
                    <input
                      id="venue"
                      maxLength={140}
                      value={form.venue}
                      onChange={set("venue")}
                      className="field mt-3"
                    />
                  </div>
                  <div>
                    <label htmlFor="budget" className="eyebrow">
                      Budget range
                    </label>
                    <select id="budget" value={form.budget} onChange={set("budget")} className="field mt-3">
                      {budgets.map((b) => (
                        <option key={b}>{b}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="eyebrow">
                    Tell us about your functions
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    maxLength={1000}
                    value={form.message}
                    onChange={set("message")}
                    className="field mt-3"
                  />
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <button type="submit" className="btn-gold w-full">
                    Send enquiry
                  </button>
                  <a
                    href={waLink(summary)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline-gold w-full text-center"
                  >
                    Send on WhatsApp
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
