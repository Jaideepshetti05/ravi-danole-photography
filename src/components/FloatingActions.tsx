import { Link } from "@tanstack/react-router";
import { STUDIO, waLink } from "@/lib/studio";

export function FloatingActions() {
  return (
    <>
      {/* Desktop floating WhatsApp */}
      <a
        href={waLink("Hi Ravi Danole Photography, I'd like to check availability for my event.")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-24 right-5 z-50 hidden h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[0_18px_40px_-12px_rgba(0,0,0,0.8)] transition-transform duration-300 hover:scale-110 md:flex"
      >
        <svg viewBox="0 0 24 24" className="h-7 w-7 fill-current" aria-hidden="true">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.28-1.38a9.9 9.9 0 0 0 4.76 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.06c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.13.82.84-3.05-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24Zm4.52-6.17c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.79.97-.14.16-.29.18-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43h-.48c-.16 0-.43.06-.65.31-.22.25-.85.83-.85 2.03s.87 2.35.99 2.51c.12.16 1.71 2.61 4.14 3.66.58.25 1.03.4 1.38.51.58.19 1.11.16 1.53.1.47-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.17-.47-.29Z" />
        </svg>
      </a>

      {/* Mobile sticky action bar */}
      <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-3 border-t border-border bg-background/95 backdrop-blur md:hidden">
        <a
          href={STUDIO.phoneHref}
          className="py-3.5 text-center text-[0.65rem] uppercase tracking-[0.2em] text-foreground"
        >
          Call
        </a>
        <a
          href={waLink("Hi Ravi Danole Photography, I'd like to check availability for my event.")}
          target="_blank"
          rel="noopener noreferrer"
          className="border-x border-border py-3.5 text-center text-[0.65rem] uppercase tracking-[0.2em] text-primary"
        >
          WhatsApp
        </a>
        <Link
          to="/contact"
          className="bg-primary py-3.5 text-center text-[0.65rem] uppercase tracking-[0.2em] text-primary-foreground"
        >
          Book Now
        </Link>
      </div>
    </>
  );
}
