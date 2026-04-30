"use client";

import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { SectionLabel, Heading, Text } from "@/components/ui/typography";
import { Button } from "@/components/ui/button";
import { FadeIn, StaggerGroup, StaggerItem } from "@/components/ui/motion";
import { PRICING_PLANS } from "@/lib/constants";

export function PricingPreview() {
  return (
    <Section
      className="bg-[var(--color-surface-alt)]"
      aria-labelledby="pricing-preview-heading"
    >
      <Container>
        <FadeIn className="mx-auto mb-12 max-w-2xl text-center">
          <SectionLabel className="mb-3">Simple pricing</SectionLabel>
          <Heading as="h2" id="pricing-preview-heading" size="2xl" serif>
            Start free. Scale when you&apos;re ready.
          </Heading>
          <Text muted className="mt-4">
            Every plan includes a 14-day free trial. No credit card required.
            No hidden fees. Cancel anytime.
          </Text>
        </FadeIn>

        <StaggerGroup className="grid grid-cols-1 gap-6 md:grid-cols-3 md:items-start">
          {PRICING_PLANS.map((plan) => (
            <StaggerItem key={plan.name}>
              <article
                className={`relative flex h-full flex-col rounded-2xl p-7 ${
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

                {/* Plan header */}
                <div className="mb-6">
                  <h3 className="text-lg font-bold text-[var(--color-fg)]">{plan.name}</h3>
                  <p className="mt-1 text-sm text-[var(--color-fg-muted)]">{plan.description}</p>
                  <div className="mt-4 flex items-end gap-1">
                    <span className="text-4xl font-black tracking-tight text-[var(--color-fg)]">
                      ${plan.price}
                    </span>
                    <span className="mb-1 text-sm text-[var(--color-fg-muted)]">
                      /{plan.period}
                    </span>
                  </div>
                </div>

                {/* CTA */}
                <Button
                  variant={plan.highlighted ? "primary" : "outline"}
                  size="md"
                  className="w-full"
                  asChild
                >
                  <Link href="/demo">
                    {plan.cta}
                    {plan.highlighted && (
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    )}
                  </Link>
                </Button>

                {/* Features */}
                <ul className="mt-6 flex flex-col gap-3" role="list">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          plan.highlighted
                            ? "text-[var(--color-primary-600)]"
                            : "text-[var(--color-success)]"
                        }`}
                        aria-hidden="true"
                      />
                      <span className="text-sm text-[var(--color-fg-muted)]">{feature}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>

        {/* Full pricing link */}
        <FadeIn variant="fadeIn" className="mt-8 text-center">
          <Button variant="ghost" size="md" asChild>
            <Link href="/pricing" className="gap-2">
              Compare all features in detail
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </FadeIn>
      </Container>
    </Section>
  );
}
