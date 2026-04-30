"use client";

import {
  Calendar,
  Bell,
  CreditCard,
  Users,
  BarChart3,
  Globe,
} from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { SectionLabel, Heading, Text } from "@/components/ui/typography";
import { FadeIn, StaggerGroup, StaggerItem } from "@/components/ui/motion";
import { FEATURES } from "@/lib/constants";

const ICON_MAP = {
  Calendar,
  Bell,
  CreditCard,
  Users,
  BarChart3,
  Globe,
} as const;

type IconName = keyof typeof ICON_MAP;

export function FeatureGrid() {
  return (
    <Section aria-labelledby="features-heading" id="features">
      <Container>
        {/* Section header */}
        <FadeIn className="mx-auto mb-14 max-w-2xl text-center">
          <SectionLabel className="mb-3">Everything you need</SectionLabel>
          <Heading as="h2" id="features-heading" size="2xl" serif>
            One platform. Every tool your business needs.
          </Heading>
          <Text muted className="mt-4">
            Stop juggling multiple apps. RandevuOnline brings scheduling, reminders,
            payments, and analytics together in a single, beautifully designed platform.
          </Text>
        </FadeIn>

        {/* Feature grid */}
        <StaggerGroup className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, index) => {
            const Icon = ICON_MAP[feature.icon as IconName] ?? Calendar;
            const isHighlighted = index === 0;

            return (
              <StaggerItem key={feature.title}>
                <article
                  className={`group relative h-full rounded-2xl p-6 transition-shadow duration-200 ${
                    isHighlighted
                      ? "border-2 border-[var(--color-primary-200)] bg-[var(--color-primary-50)] shadow-[var(--shadow-md)]"
                      : "border border-[var(--color-border)] bg-white shadow-[var(--shadow-sm)] hover:border-[var(--color-primary-200)] hover:shadow-[var(--shadow-lg)] hover:-translate-y-0.5 transition-all"
                  }`}
                >
                  {isHighlighted && (
                    <span className="absolute -top-3 left-6 rounded-full bg-[var(--color-primary-600)] px-3 py-0.5 text-xs font-semibold text-white shadow-[var(--shadow-primary)]">
                      Most impactful
                    </span>
                  )}

                  {/* Icon */}
                  <div
                    className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl ${
                      isHighlighted
                        ? "bg-[var(--color-primary-600)] text-white shadow-[var(--shadow-primary)]"
                        : "bg-[var(--color-primary-100)] text-[var(--color-primary-600)] group-hover:bg-[var(--color-primary-600)] group-hover:text-white transition-colors duration-200"
                    }`}
                    aria-hidden="true"
                  >
                    <Icon className="h-6 w-6" />
                  </div>

                  <h3
                    className={`mb-2 text-base font-semibold ${
                      isHighlighted ? "text-[var(--color-primary-900)]" : "text-[var(--color-fg)]"
                    }`}
                  >
                    {feature.title}
                  </h3>
                  <p
                    className={`text-sm leading-relaxed ${
                      isHighlighted ? "text-[var(--color-primary-700)]" : "text-[var(--color-fg-muted)]"
                    }`}
                  >
                    {feature.description}
                  </p>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </Container>
    </Section>
  );
}
