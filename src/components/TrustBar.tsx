import { TRUST } from "@/lib/studio";

export function TrustBar({ compact = false }: { compact?: boolean }) {
  const items = compact ? TRUST.slice(0, 4) : TRUST;
  return (
    <div
      className={`grid gap-px border-y border-border bg-border ${
        compact ? "grid-cols-2 md:grid-cols-4" : "grid-cols-2 md:grid-cols-3 lg:grid-cols-6"
      }`}
    >
      {items.map((s) => (
        <div key={s.label} className="bg-background px-4 py-6 text-center">
          <p className="font-display text-3xl text-primary md:text-4xl">{s.value}</p>
          <p className="mt-1 text-[0.6rem] uppercase tracking-[0.2em] text-muted-foreground">
            {s.label}
          </p>
        </div>
      ))}
    </div>
  );
}
