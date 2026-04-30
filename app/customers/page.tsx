import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Star, Quote } from "lucide-react";
import { PageWrapper } from "@/components/shared/PageWrapper";
import { Container, Section } from "@/components/ui/container";
import { Heading, Text, SectionLabel, Badge } from "@/components/ui/typography";
import { Button } from "@/components/ui/button";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { CASE_STUDIES, RESULTS_METRICS } from "@/lib/customers-data";
import { APP_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Customer Stories — Real Results from Real Businesses",
  description:
    "See how salons, spas, clinics, and freelancers use RandevuOnline to reduce no-shows, grow revenue, and reclaim their time.",
  alternates: { canonical: `${APP_URL}/customers` },
  openGraph: { url: `${APP_URL}/customers` },
};

const AVATAR_COLORS = [
  "bg-[var(--color-primary-100)] text-[var(--color-primary-700)]",
  "bg-cyan-100 text-cyan-700",
  "bg-emerald-100 text-emerald-700",
  "bg-amber-100 text-amber-700",
  "bg-red-100 text-red-700",
  "bg-pink-100 text-pink-700",
] as const;

export default function CustomersPage() {
  return (
    <PageWrapper>
      {/* Hero */}
      <Section spacing="md" className="bg-[var(--color-surface-alt)]" aria-labelledby="customers-hero-heading">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="primary" className="mb-5">Customer stories</Badge>
            <Heading as="h1" id="customers-hero-heading" size="3xl" serif>
              Real businesses. Measurable results.
            </Heading>
            <Text muted size="lg" className="mt-5 max-w-xl mx-auto">
              Over 12,000 service businesses trust RandevuOnline. Here are some of their stories —
              in their own words, with real numbers.
            </Text>
          </div>
        </Container>
      </Section>

      {/* Results metrics */}
      <Section spacing="sm" aria-label="Platform results">
        <Container>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {RESULTS_METRICS.map(({ value, label, description }) => (
              <div
                key={label}
                className="rounded-2xl border border-[var(--color-border)] bg-white p-6 shadow-[var(--shadow-sm)] text-center"
              >
                <p className="text-3xl font-black tracking-tight text-[var(--color-primary-600)] md:text-4xl">
                  {value}
                </p>
                <p className="mt-1 text-sm font-semibold text-[var(--color-fg)]">{label}</p>
                <p className="mt-1 text-xs text-[var(--color-fg-subtle)]">{description}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Case studies grid */}
      <Section spacing="md" aria-labelledby="case-studies-heading">
        <Container>
          <div className="mb-12 text-center">
            <SectionLabel className="mb-3">Case studies</SectionLabel>
            <Heading as="h2" id="case-studies-heading" size="2xl" serif>
              From chaos to clarity
            </Heading>
            <Text muted className="mt-4 max-w-xl mx-auto">
              Each of these businesses faced a different challenge. Here&apos;s how they solved it.
            </Text>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {CASE_STUDIES.map((study, index) => (
              <article
                key={study.slug}
                className="flex flex-col rounded-2xl border border-[var(--color-border)] bg-white shadow-[var(--shadow-md)] overflow-hidden hover:shadow-[var(--shadow-xl)] transition-shadow duration-200"
              >
                {/* Cover strip */}
                <div
                  className="h-2 w-full"
                  style={{ background: study.coverColor }}
                  aria-hidden="true"
                />

                <div className="flex flex-col flex-1 p-6 md:p-7">
                  {/* Header */}
                  <div className="flex items-start gap-4 mb-5">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-sm font-bold ${AVATAR_COLORS[index % AVATAR_COLORS.length]}`}
                      aria-hidden="true"
                    >
                      {study.ownerInitials}
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-[var(--color-fg)]">{study.company}</p>
                      <p className="text-sm text-[var(--color-fg-muted)]">
                        {study.businessType} · {study.location}
                      </p>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {study.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-[var(--color-surface-alt)] border border-[var(--color-border)] px-2.5 py-0.5 text-xs text-[var(--color-fg-muted)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Metrics */}
                  <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {study.metrics.map(({ value, label }) => (
                      <div
                        key={label}
                        className="rounded-xl bg-[var(--color-primary-50)] border border-[var(--color-primary-100)] p-3 text-center"
                      >
                        <p className="text-lg font-black text-[var(--color-primary-700)]">{value}</p>
                        <p className="text-xs text-[var(--color-primary-600)] leading-tight mt-0.5">{label}</p>
                      </div>
                    ))}
                  </div>

                  {/* Challenge & Solution */}
                  <div className="mb-5 flex flex-col gap-3">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-fg-subtle)] mb-1">
                        Challenge
                      </p>
                      <p className="text-sm text-[var(--color-fg-muted)] leading-relaxed">{study.challenge}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-fg-subtle)] mb-1">
                        Solution
                      </p>
                      <p className="text-sm text-[var(--color-fg-muted)] leading-relaxed">{study.solution}</p>
                    </div>
                  </div>

                  {/* Quote */}
                  <blockquote className="flex-1 rounded-xl bg-[var(--color-surface-alt)] border border-[var(--color-border)] p-4 flex gap-3">
                    <Quote
                      className="h-5 w-5 shrink-0 text-[var(--color-primary-400)] mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm italic text-[var(--color-fg-muted)] leading-relaxed">
                        {study.quote}
                      </p>
                      <footer className="mt-2">
                        <p className="text-xs font-semibold text-[var(--color-fg)]">
                          — {study.owner}, {study.ownerRole}
                        </p>
                      </footer>
                    </div>
                  </blockquote>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      {/* Testimonials strip */}
      <Section spacing="md" className="bg-[var(--color-surface-dark)]" aria-labelledby="testimonials-strip-heading">
        <Container>
          <div className="mb-10 text-center">
            <SectionLabel dark className="mb-3">What they say</SectionLabel>
            <Heading as="h2" id="testimonials-strip-heading" size="xl" serif className="text-white">
              Trusted by over 12,000 businesses
            </Heading>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {[
              {
                quote: "The best investment I've made for my salon in 5 years. Period.",
                name: "Ayşe Demir",
                company: "Ayşe Hair Studio",
                rating: 5,
              },
              {
                quote: "I was sceptical at first. After week one, I recommended it to every clinic owner I know.",
                name: "Dr. Mehmet Yılmaz",
                company: "Yılmaz Dental Practice",
                rating: 5,
              },
              {
                quote: "My clients keep asking how I manage everything so smoothly. RandevuOnline is my answer.",
                name: "Leyla Arslan",
                company: "Leyla Massage & Wellness",
                rating: 5,
              },
            ].map(({ quote, name, company, rating }) => (
              <div
                key={name}
                className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
              >
                <div className="flex mb-3" aria-label={`${rating} stars`}>
                  {Array.from({ length: rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden="true" />
                  ))}
                </div>
                <blockquote className="text-sm italic text-white/80 leading-relaxed">
                  &ldquo;{quote}&rdquo;
                </blockquote>
                <p className="mt-4 text-xs font-semibold text-white/60">
                  {name} · {company}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* CTA */}
      <Section spacing="md" aria-label="Get started">
        <Container>
          <div className="mx-auto max-w-2xl rounded-3xl border-2 border-[var(--color-primary-200)] bg-[var(--color-primary-50)] px-8 py-12 text-center">
            <SectionLabel className="mb-3">Ready to write your story?</SectionLabel>
            <Heading as="h2" size="xl" serif>
              Join 12,000+ businesses already using RandevuOnline
            </Heading>
            <Text muted className="mt-4 max-w-md mx-auto">
              Start your free 14-day trial. No credit card. Setup in 30 minutes.
            </Text>
            <Button variant="primary" size="xl" className="mt-7" asChild>
              <Link href="/demo">
                Get your free demo
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </Container>
      </Section>

      <FinalCTA />
    </PageWrapper>
  );
}
