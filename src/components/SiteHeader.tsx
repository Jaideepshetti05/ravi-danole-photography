import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { STUDIO, waLink } from "@/lib/studio";

const links = [
  { to: "/", label: "Home" },
  { to: "/weddings", label: "Weddings" },
  { to: "/pre-wedding", label: "Pre Wedding" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/services", label: "Services" },
  { to: "/packages", label: "Packages" },
  { to: "/reviews", label: "Reviews" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-background/92 backdrop-blur-md border-b border-border" : ""
      }`}
    >
      <div className="hidden border-b border-border/60 bg-ink/80 px-6 py-1.5 text-[0.6rem] uppercase tracking-[0.24em] text-muted-foreground md:block md:px-12">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between">
          <span className="text-primary">★ 4.9 Google Rating · 500+ Happy Couples</span>
          <span className="flex items-center gap-6">
            <a href={STUDIO.phoneHref} className="hover:text-primary">
              {STUDIO.phone}
            </a>
            <a
              href={waLink("Hi Ravi Danole Photography, I want to enquire about photography.")}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary"
            >
              WhatsApp Us
            </a>
          </span>
        </div>
      </div>

      <div className="mx-auto grid max-w-[1600px] grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-3 md:gap-6 md:px-12 md:py-3.5">
        <Link to="/" className="min-w-0">
          <span className="block truncate font-display text-base tracking-[0.24em] uppercase md:text-lg md:tracking-[0.3em]">
            Ravi Danole<span className="text-primary"> Photography</span>
          </span>
          <span className="mt-0.5 hidden truncate text-[0.5rem] tracking-[0.32em] uppercase text-muted-foreground sm:block">
            {STUDIO.tagline}
          </span>
        </Link>


        <nav className="hidden items-center gap-5 lg:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-[0.65rem] uppercase tracking-[0.18em] text-muted-foreground transition-colors duration-300 hover:text-primary"
              activeProps={{ className: "text-primary" }}
              activeOptions={{ exact: l.to === "/" }}
            >
              {l.label}
            </Link>
          ))}
          <Link to="/contact" className="btn-gold !px-6 !py-2.5">
            Book Now
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          className="shrink-0 text-[0.7rem] uppercase tracking-[0.24em] text-primary lg:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav className="grid max-h-[calc(100vh-6rem)] grid-cols-2 gap-x-6 gap-y-4 overflow-y-auto border-t border-border bg-background px-5 py-6 lg:hidden">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className="font-display text-2xl text-foreground"
            >
              {l.label}
            </Link>
          ))}
          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className="btn-gold col-span-2 mt-2"
          >
            Book Now
          </Link>
        </nav>
      )}
    </header>
  );
}
