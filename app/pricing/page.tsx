import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { CheckCircle2, X, ArrowRight } from "lucide-react";
import { PageWrapper } from "@/components/shared/PageWrapper";
import { Container, Section } from "@/components/ui/container";
import { Heading, Text, SectionLabel, Badge } from "@/components/ui/typography";
import { Button } from "@/components/ui/button";
import { FinalCTA } from "@/components/sections/FinalCTA";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { PRICING_PLANS, APP_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Pricing — Simple, Transparent Plans",
  description:
    "Start free for 14 days. Choose the plan that fits your business — Starter at $29, Growth at $79, or Scale at $149/month. No hidden fees.",
  alternates: { canonical: `${APP_URL}/pricing` },
  openGraph: { url: `${APP_URL}/pricing` },
};

const FEATURE_COMPARISON = [
  {
    category: "Scheduling",
    features: [
      { name: "Monthly appointments", starter: "100", growth: "Unlimited", scale: "Unlimited" },
      { name: "Staff members", starter: "1", growth: "Up to 5", scale: "Unlimited" },
      { name: "Online booking page", starter: true, growth: true, scale: true },
      { name: "Custom booking page branding", starter: false, growth: true, scale: true },
      { name: "Multi-location support", starter: false, growth: false, scale: true },
      { name: "Buffer time between appointments", starter: true, growth: true, scale: true },
      { name: "Recurring appointments", starter: false, growth: true, scale: true },
    ],
  },
  {
    category: "Communication",
    features: [
      { name: "Email reminders", starter: true, growth: true, scale: true },
      { name: "SMS reminders", starter: false, growth: true, scale: true },
      { name: "Two-way messaging", starter: false, growth: true, scale: true },
      { name: "Custom message templates", starter: false, growth: true, scale: true },
      { name: "Automated follow-ups", starter: false, growth: true, scale: true },
    ],
  },
  {
    category: "Payments",
    features: [
      { name: "Online payment processing", starter: false, growth: true, scale: true },
      { name: "Deposit collection", starter: false, growth: true, scale: true },
      { name: "Cancellation fee automation", starter: false, growth: true, scale: true },
      { name: "Packages & memberships", starter: false, growth: false, scale: true },
    ],
  },
  {
    category: "Analytics",
    features: [
      { name: "Basic analytics", starter: true, growth: true, scale: true },
      { name: "Revenue reports", starter: false, growth: true, scale: true },
      { name: "Staff performance tracking", starter: false, growth: true, scale: true },
      { name: "Client retention metrics", starter: false, growth: false, scale: true },
      { name: "Custom report exports", starter: false, growth: false, scale: true },
    ],
  },
  {
    category: "Support",
    features: [
      { name: "Email support", starter: true, growth: true, scale: true },
      { name: "Priority support", starter: false, growth: true, scale: true },
      { name: "Onboarding call", starter: false, growth: true, scale: true },
      { name: "Dedicated account manager", starter: false, growth: false, scale: true },
      { name: "SLA guarantee", starter: false, growth: false, scale: true },
    ],
  },
] as const;

const PRICING_FAQ = [
  {
    question: "Can I switch plans at any time?",
    answer:
      "Yes. Upgrade or downgrade at any time. When upgrading, you'll be charged the prorated difference immediately. Downgrades take effect at the start of your next billing cycle.",
  },
  {
    question: "What happens after my free trial ends?",
    answer:
      "After 14 days, you'll need to choose a paid plan to continue. We'll send reminders before the trial ends. If you don't choose a plan, your account will be paused — your data is safe and you can reactivate at any time.",
  },
  {
    question: "Do you charge per appointment?",
    answer:
      "No. All plans are flat monthly fees. On the Starter plan, there's a limit of 100 appointments per month. Growth and Scale plans have unlimited appointments.",
  },
  {
    question: "Is there a setup fee?",
    answer:
      "No. There are no setup fees, no contracts, and no hidden charges. The price you see is the price you pay.",
  },
  {
    question: "Can I get a refund?",
    answer:
      "If you're not satisfied within your first 30 days on a paid plan, contact us for a full refund — no questions asked.",
  },
  {
    question: "Do SMS reminders cost extra?",
    answer:
      "SMS reminders are included in the Growth and Scale plans at no extra charge. Usage is subject to fair use limits (1,000 SMS/month on Growth, unlimited on Scale).",
  },
] as const;

type PlanKey = "starter" | "growth" | "scale";
const PLAN_KEYS: PlanKey[] = ["starter", "growth", "scale"];

function FeatureCell({ value }: { value: boolean | string }) {
  if (typeof value === "boolean") {
    return value ? (
      <CheckCircle2 className="h-5 w-5 text-[var(--color-primary-600)] mx-auto" aria-label="Included" />
    ) : (
      <X className="h-4 w-4 text-[var(--color-fg-subtle)] mx-auto" aria-label="Not included" />
    );
  }
  return <span className="text-sm font-medium text-[var(--color-fg)]">{value}</span>;
}

export default function PricingPage() {
  return (
    <PageWrapper>
      {/* Hero */}
      <Section spacing="md" className="bg-[var(--color-surface-alt)]" aria-labelledby="pricing-hero-heading">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="primary" className="mb-5">Simple, transparent pricing</Badge>
            <Heading as="h1" id="pricing-hero-heading" size="3xl" serif>
              Pricing that grows with your business
            </Heading>
            <Text muted size="lg" className="mt-5">
              Start free for 14 days. No credit card. No hidden fees.
              Switch plans or cancel anytime — we mean it.
            </Text>
          </div>
        </Container>
      </Section>

      {/* Plans grid */}
      <Section spacing="md" aria-label="Pricing plans">
        <Container>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:items-start">
            {PRICING_PLANS.map((plan) => (
              <article
                key={plan.name}
                className={`relative flex flex-col rounded-2xl p-7 ${
                  plan.highlighted
                    ? "border-2 border-[var(--color-primary-500)] bg-white shadow-[var(--shadow-primary-lg)]"
                    : "border border-[var(--color-border)] bg-white shadow-[var(--shadow-sm)]"
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="rounded-full bg-[var(--color-primary-600)] px-4 py-1 text-xs font-bold text-white shadow-[var(--shadow-primary)]">
                      Most popular
                    </span>
                  </div>
                )}
                <div className="mb-6">
                  <h2 className="text-xl font-bold text-[var(--color-fg)]">{plan.name}</h2>
                  <p className="mt-1 text-sm text-[var(--color-fg-muted)]">{plan.description}</p>
                  <div className="mt-4 flex items-end gap-1">
                    <span className="text-5xl font-black tracking-tight text-[var(--color-fg)]">
                      ${plan.price}
                    </span>
                    <span className="mb-1.5 text-sm text-[var(--color-fg-muted)]">/{plan.period}</span>
                  </div>
                  <p className="mt-1 text-xs text-[var(--color-fg-subtle)]">Billed monthly. Annual billing saves 20%.</p>
                </div>
                <Button
                  variant={plan.highlighted ? "primary" : "outline"}
                  size="md"
                  className="w-full"
                  asChild
                >
                  <Link href="/demo">
                    {plan.cta}
                    {plan.highlighted && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
                  </Link>
                </Button>
                <ul className="mt-6 flex flex-col gap-3" role="list">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className={`mt-0.5 h-4 w-4 shrink-0 ${plan.highlighted ? "text-[var(--color-primary-600)]" : "text-[var(--color-success)]"}`}
                        aria-hidden="true"
                      />
                      <span className="text-sm text-[var(--color-fg-muted)]">{f}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-[var(--color-fg-subtle)]">
            All plans include a 14-day free trial. No credit card required.
          </p>
        </Container>
      </Section>

      {/* Feature comparison table */}
      <Section spacing="md" className="bg-[var(--color-surface-alt)]" aria-label="Feature comparison">
        <Container size="lg">
          <div className="mb-10 text-center">
            <SectionLabel className="mb-3">Full comparison</SectionLabel>
            <Heading as="h2" size="xl" serif>Every feature, side by side</Heading>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-[var(--color-border)] bg-white shadow-[var(--shadow-md)]">
            <table className="w-full min-w-[640px]">
              <caption className="sr-only">
                Feature comparison across Starter, Growth, and Scale plans
              </caption>
              <thead>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-surface-alt)]">
                  <th
                    scope="col"
                    className="py-4 pl-6 pr-4 text-left text-sm font-semibold text-[var(--color-fg)]"
                  >
                    Feature
                  </th>
                  {PRICING_PLANS.map((plan) => (
                    <th
                      key={plan.name}
                      scope="col"
                      className={`w-[18%] py-4 px-4 text-center text-sm font-bold ${
                        plan.highlighted
                          ? "text-[var(--color-primary-600)]"
                          : "text-[var(--color-fg)]"
                      }`}
                    >
                      {plan.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {FEATURE_COMPARISON.map((section) => (
                  <React.Fragment key={section.category}>
                    <tr className="border-b border-[var(--color-border)] bg-[var(--color-surface-alt)]">
                      <th
                        scope="colgroup"
                        colSpan={4}
                        className="py-2.5 pl-6 text-left text-xs font-bold uppercase tracking-wider text-[var(--color-fg-subtle)]"
                      >
                        {section.category}
                      </th>
                    </tr>
                    {section.features.map((feature) => (
                      <tr
                        key={feature.name}
                        className="border-b border-[var(--color-border)] last:border-0 hover:bg-[var(--color-surface-alt)] transition-colors"
                      >
                        <td className="py-3.5 pl-6 pr-4 text-sm text-[var(--color-fg-muted)]">
                          {feature.name}
                        </td>
                        {PLAN_KEYS.map((key) => (
                          <td key={key} className="py-3.5 px-4 text-center">
                            <FeatureCell value={feature[key] as boolean | string} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </Section>

      {/* Pricing FAQ */}
      <Section spacing="md" aria-labelledby="pricing-faq-heading">
        <Container size="md">
          <div className="mb-10 text-center">
            <SectionLabel className="mb-3">FAQ</SectionLabel>
            <Heading as="h2" id="pricing-faq-heading" size="xl" serif>
              Pricing questions answered
            </Heading>
          </div>
          <Accordion type="multiple" className="w-full">
            {PRICING_FAQ.map((item, i) => (
              <AccordionItem key={i} value={`faq-${i}`}>
                <AccordionTrigger>{item.question}</AccordionTrigger>
                <AccordionContent>{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Container>
      </Section>

      <FinalCTA />
    </PageWrapper>
  );
}
