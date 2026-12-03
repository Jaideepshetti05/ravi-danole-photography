import { Link } from "@tanstack/react-router";
import { STUDIO, waLink, CITIES } from "@/lib/studio";

export function SiteFooter() {
  return (
    <footer className="border-t border-border px-6 pb-24 pt-14 md:px-12 md:pb-14">
      <div className="mx-auto grid max-w-[1600px] gap-10 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <p className="font-display text-2xl tracking-[0.18em] uppercase">
            Ravi Danole<span className="text-primary"> Photography</span>
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Luxury wedding, pre-wedding and event photography studio in Bengaluru,
            covering Karnataka and destination weddings across India.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={waLink("Hi Ravi Danole Photography, I'd like to enquire.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold !px-6 !py-2.5"
            >
              WhatsApp
            </a>
            <a href={STUDIO.phoneHref} className="btn-outline-gold !px-6 !py-2.5">
              Call Now
            </a>
          </div>
        </div>

        <div>
          <p className="eyebrow">Quick Links</p>
          <ul className="mt-5 space-y-2.5 text-sm text-muted-foreground">
            {[
              { to: "/weddings", label: "Wedding Services" },
              { to: "/pre-wedding", label: "Pre Wedding" },
              { to: "/portfolio", label: "Portfolio" },
              { to: "/packages", label: "Packages" },
              { to: "/reviews", label: "Reviews" },
              { to: "/contact", label: "Contact" },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="transition-colors hover:text-primary">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow">We Cover</p>
          <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-muted-foreground">
            {CITIES.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow">Studio</p>
          <ul className="mt-5 space-y-2.5 text-sm text-muted-foreground">
            <li>{STUDIO.address}</li>
            <li>{STUDIO.hours}</li>
            <li>
              <a href={STUDIO.phoneHref} className="hover:text-primary">
                {STUDIO.phone}
              </a>
            </li>
            <li><a href={`mailto:${STUDIO.email}`} className="hover:text-primary">{STUDIO.email}</a></li>
          </ul>
          <div className="mt-5 flex gap-4 text-[0.65rem] uppercase tracking-[0.2em] text-primary">
            <a href={STUDIO.instagram} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
            <a href={STUDIO.youtube} target="_blank" rel="noopener noreferrer">
              YouTube
            </a>
            <a href={STUDIO.facebook} target="_blank" rel="noopener noreferrer">
              Facebook
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-[1600px] flex-col gap-2 border-t border-border pt-6 text-[0.62rem] uppercase tracking-[0.22em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} Ravi Danole Photography, Belagavi</span>
        <span>Wedding Photographer in Bangalore · Karnataka · India</span>
      </div>
    </footer>
  );
}
