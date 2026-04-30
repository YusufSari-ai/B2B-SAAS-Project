import { Container } from "@/components/ui/container";

const TRUST_LOGOS = [
  { name: "Bloom Beauty Studio", abbr: "BB" },
  { name: "Serenity Spa & Wellness", abbr: "SS" },
  { name: "Okafor Dental", abbr: "OD" },
  { name: "FitLife Physio", abbr: "FL" },
  { name: "The Collective Hair Bar", abbr: "CH" },
  { name: "MindBody Clinic", abbr: "MB" },
  { name: "Luxe Nails & Beauty", abbr: "LN" },
  { name: "Peak Performance Gym", abbr: "PP" },
] as const;

const TRUST_METRICS = [
  { value: "12,000+", label: "businesses trust us" },
  { value: "2.4M+", label: "appointments booked" },
  { value: "98.9%", label: "uptime SLA" },
] as const;

export function TrustBar() {
  return (
    <section
      className="border-y border-[var(--color-border)] bg-[var(--color-surface-alt)] py-12"
      aria-label="Trusted by"
    >
      <Container>
        <p className="mb-8 text-center text-xs font-semibold uppercase tracking-widest text-[var(--color-fg-subtle)]">
          Trusted by service businesses across Turkey and beyond
        </p>

        {/* Logo ticker */}
        <div
          className="relative overflow-hidden"
          aria-label="Customer logos"
          role="list"
        >
          {/* Fade edges */}
          <div
            className="pointer-events-none absolute left-0 top-0 bottom-0 z-10 w-20"
            style={{
              background:
                "linear-gradient(to right, var(--color-surface-alt) 0%, transparent 100%)",
            }}
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute right-0 top-0 bottom-0 z-10 w-20"
            style={{
              background:
                "linear-gradient(to left, var(--color-surface-alt) 0%, transparent 100%)",
            }}
            aria-hidden="true"
          />

          {/* Scrolling row */}
          <div className="flex items-center gap-8 overflow-x-auto pb-2 scrollbar-none px-4">
            {[...TRUST_LOGOS, ...TRUST_LOGOS].map((logo, i) => (
              <div
                key={`${logo.abbr}-${i}`}
                role="listitem"
                aria-label={logo.name}
                className="flex shrink-0 items-center gap-3 rounded-xl border border-[var(--color-border)] bg-white px-5 py-3 shadow-[var(--shadow-sm)]"
              >
                {/* Avatar */}
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--color-primary-100)] text-xs font-bold text-[var(--color-primary-700)]">
                  {logo.abbr}
                </div>
                <span className="whitespace-nowrap text-sm font-medium text-[var(--color-fg-muted)]">
                  {logo.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Metrics strip */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {TRUST_METRICS.map(({ value, label }) => (
            <div
              key={label}
              className="flex flex-col items-center gap-1 rounded-2xl border border-[var(--color-border)] bg-white px-6 py-5 shadow-[var(--shadow-sm)]"
            >
              <span className="text-2xl font-bold tracking-tight text-[var(--color-fg)] md:text-3xl">
                {value}
              </span>
              <span className="text-sm text-[var(--color-fg-muted)]">{label}</span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
