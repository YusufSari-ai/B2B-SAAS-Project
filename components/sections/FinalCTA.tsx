import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

const GUARANTEES = [
  "14-day free trial",
  "No credit card required",
  "Cancel anytime",
  "Setup in 30 minutes",
] as const;

export function FinalCTA() {
  return (
    <Section
      className="relative overflow-hidden"
      aria-labelledby="final-cta-heading"
    >
      {/* Background */}
      <div
        className="absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "linear-gradient(135deg, var(--color-primary-700) 0%, var(--color-primary-900) 50%, #1e1b4b 100%)",
        }}
      />
      {/* Subtle pattern overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        aria-hidden="true"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
          backgroundSize: "32px 32px",
        }}
      />
      {/* Radial glows */}
      <div
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-96 w-96 rounded-full opacity-20 blur-3xl"
        aria-hidden="true"
        style={{ background: "var(--color-primary-400)" }}
      />

      <Container className="relative z-10">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-[var(--color-primary-300)]">
            Ready to grow?
          </p>
          <h2
            id="final-cta-heading"
            className="font-serif text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl text-balance"
          >
            Start filling your calendar in under 30 minutes
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/70">
            Join 12,000+ service businesses that have switched to smarter scheduling.
            Your first 14 days are completely free — no commitment required.
          </p>

          {/* CTA buttons */}
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Button variant="inverse-primary" size="xl" asChild>
              <Link href="/demo">
                Get your free demo
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
            </Button>
            <Button variant="ghost-inverse" size="xl" asChild>
              <Link href="/pricing">View pricing</Link>
            </Button>
          </div>

          {/* Guarantees */}
          <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {GUARANTEES.map((g) => (
              <li key={g} className="flex items-center gap-1.5 text-sm text-white/60">
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-[var(--color-primary-400)]"
                  aria-hidden="true"
                />
                {g}
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom social proof */}
        <div className="mx-auto mt-14 grid max-w-xl grid-cols-3 gap-4">
          {[
            { value: "12,000+", label: "Active businesses" },
            { value: "4.9★", label: "Average rating" },
            { value: "60%", label: "Avg no-show drop" },
          ].map(({ value, label }) => (
            <div
              key={label}
              className="flex flex-col items-center gap-1 rounded-xl border border-white/10 bg-white/5 px-4 py-4 backdrop-blur-sm"
            >
              <span className="text-xl font-bold text-white md:text-2xl">{value}</span>
              <span className="text-center text-xs text-white/50">{label}</span>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
