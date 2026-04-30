import type { Metadata } from "next";
import { CheckCircle2, Calendar, Users, TrendingUp, ShieldCheck, Clock } from "lucide-react";
import { PageWrapper } from "@/components/shared/PageWrapper";
import { Container, Section } from "@/components/ui/container";
import { Heading, Text, SectionLabel, Badge } from "@/components/ui/typography";
import { DemoForm } from "@/components/sections/DemoForm";
import { APP_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Book a Free Demo — See RandevuOnline in Action",
  description:
    "Schedule a 30-minute personalised demo. See exactly how RandevuOnline will reduce no-shows and grow revenue for your specific type of business.",
  alternates: { canonical: `${APP_URL}/demo` },
  openGraph: { url: `${APP_URL}/demo` },
};

const DEMO_BENEFITS = [
  {
    icon: Calendar,
    title: "Personalised walkthrough",
    description: "We configure a live demo around your specific business type and workflows.",
  },
  {
    icon: TrendingUp,
    title: "Custom ROI calculation",
    description: "We run the numbers for your business and show you exactly what to expect.",
  },
  {
    icon: Users,
    title: "Q&A with a product expert",
    description: "Ask anything. We won't pitch — we'll answer every question honestly.",
  },
  {
    icon: Clock,
    title: "30 minutes, no pressure",
    description: "Short, focused, and completely commitment-free. Cancel anytime.",
  },
] as const;

const TRUST_INDICATORS = [
  { value: "12,000+", label: "businesses onboarded" },
  { value: "< 30 min", label: "average setup time" },
  { value: "4.9/5", label: "demo satisfaction" },
  { value: "Free", label: "no credit card needed" },
] as const;

export default function DemoPage() {
  return (
    <PageWrapper>
      {/* Hero */}
      <Section spacing="md" className="bg-[var(--color-surface-alt)]" aria-labelledby="demo-hero-heading">
        <Container>
          <div className="mx-auto max-w-xl text-center">
            <Badge variant="primary" className="mb-5">Free, no-obligation demo</Badge>
            <Heading as="h1" id="demo-hero-heading" size="2xl" serif>
              See RandevuOnline built for your business
            </Heading>
            <Text muted size="lg" className="mt-4">
              Book a 30-minute personalised demo with one of our product experts.
              We&apos;ll show you exactly what your business will look like on the platform.
            </Text>
          </div>
        </Container>
      </Section>

      {/* Main content: form + benefits */}
      <Section spacing="md">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_420px] lg:items-start xl:gap-16">
            {/* Left: benefits + trust */}
            <div className="order-2 lg:order-1 flex flex-col gap-10">
              {/* Benefits */}
              <div>
                <SectionLabel className="mb-5">What you&apos;ll get</SectionLabel>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {DEMO_BENEFITS.map(({ icon: Icon, title, description }) => (
                    <div
                      key={title}
                      className="flex gap-4 rounded-2xl border border-[var(--color-border)] bg-white p-5 shadow-[var(--shadow-sm)]"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-primary-100)]">
                        <Icon className="h-5 w-5 text-[var(--color-primary-600)]" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[var(--color-fg)]">{title}</p>
                        <p className="mt-0.5 text-xs leading-relaxed text-[var(--color-fg-muted)]">{description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Trust stats */}
              <div className="rounded-2xl border border-[var(--color-border)] bg-white p-6 shadow-[var(--shadow-sm)]">
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {TRUST_INDICATORS.map(({ value, label }) => (
                    <div key={label} className="text-center">
                      <p className="text-xl font-black text-[var(--color-primary-600)] md:text-2xl">{value}</p>
                      <p className="mt-0.5 text-xs text-[var(--color-fg-muted)]">{label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Testimonial quote */}
              <figure className="rounded-2xl border-l-4 border-[var(--color-primary-400)] bg-[var(--color-primary-50)] py-5 pl-6 pr-5">
                <blockquote className="text-sm italic text-[var(--color-fg-muted)] leading-relaxed">
                  &ldquo;I almost didn&apos;t book the demo because I thought it would be a sales call.
                  It wasn&apos;t — they genuinely walked me through my exact workflow and answered
                  every question. I signed up the same day.&rdquo;
                </blockquote>
                <figcaption className="mt-3 flex items-center gap-2">
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--color-primary-200)] text-xs font-bold text-[var(--color-primary-800)]">
                    AY
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[var(--color-fg)]">Ayşe Yıldız</p>
                    <p className="text-xs text-[var(--color-fg-subtle)]">Owner, Yıldız Beauty Lounge</p>
                  </div>
                </figcaption>
              </figure>

              {/* Security note */}
              <div className="flex items-start gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-alt)] p-4">
                <ShieldCheck className="h-5 w-5 shrink-0 text-[var(--color-primary-600)] mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-[var(--color-fg)]">Your data is safe with us</p>
                  <p className="text-xs text-[var(--color-fg-muted)] mt-0.5 leading-relaxed">
                    We&apos;re GDPR compliant and never sell your data. Your information is used
                    solely to prepare your personalised demo.
                  </p>
                </div>
              </div>

              {/* Guaranteed bullets */}
              <ul className="flex flex-col gap-2" role="list">
                {[
                  "No contract or commitment required",
                  "No credit card at any point",
                  "Cancel or reschedule your demo anytime",
                  "Response within 1 business hour",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-[var(--color-fg-muted)]">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--color-success)]" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: form */}
            <div className="order-1 lg:order-2">
              <DemoForm />
            </div>
          </div>
        </Container>
      </Section>
    </PageWrapper>
  );
}
