import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="border-t border-border px-6 py-20 md:px-12">
      <div className="mx-auto grid max-w-[1600px] gap-14 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <p className="font-display text-3xl tracking-[0.18em] uppercase">
            Atelier<span className="text-primary"> Noir</span>
          </p>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted-foreground">
            A photography studio devoted to permanence — weddings, portraiture and
            commercial imagery made with cinematic light and archival craft.
          </p>
        </div>

        <div>
          <p className="eyebrow">Studio</p>
          <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
            <li>
              <Link to="/portfolio" className="transition-colors hover:text-primary">
                Portfolio
              </Link>
            </li>
            <li>
              <Link to="/services" className="transition-colors hover:text-primary">
                Services &amp; Investment
              </Link>
            </li>
            <li>
              <Link to="/about" className="transition-colors hover:text-primary">
                The Studio
              </Link>
            </li>
            <li>
              <Link to="/contact" className="transition-colors hover:text-primary">
                Enquire
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="eyebrow">Contact</p>
          <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
            <li>studio@ateliernoir.example</li>
            <li>+1 (212) 555 0148</li>
            <li>18 Rue Volney, Second Floor</li>
            <li>By appointment, Tue – Sat</li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-16 flex max-w-[1600px] flex-col gap-3 border-t border-border pt-8 text-[0.65rem] uppercase tracking-[0.24em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} Atelier Noir</span>
        <span>Made with intention</span>
      </div>
    </footer>
  );
}
