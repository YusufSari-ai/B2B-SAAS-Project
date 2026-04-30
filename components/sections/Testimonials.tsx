"use client";

import { Star } from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { SectionLabel, Heading, Text } from "@/components/ui/typography";
import { FadeIn, StaggerGroup, StaggerItem } from "@/components/ui/motion";

const TESTIMONIALS = [
  {
    name: "Sarah Mitchell",
    role: "Owner",
    company: "Bloom Beauty Studio",
    initials: "SM",
    content:
      "RandevuOnline transformed how we run our salon. No-shows dropped by 65% in the first month. The automated reminders are worth every penny.",
    rating: 5,
    metric: "65% fewer no-shows",
  },
  {
    name: "Dr. James Okafor",
    role: "Practice Director",
    company: "Okafor Dental Clinic",
    initials: "JO",
    content:
      "We switched from paper scheduling to RandevuOnline three years ago. Our front desk now handles 40% more patients with the same staff. Incredible ROI.",
    rating: 5,
    metric: "40% more patients",
  },
  {
    name: "Priya Sharma",
    role: "Founder",
    company: "Serenity Spa & Wellness",
    initials: "PS",
    content:
      "The online booking page alone brought in 20 new clients in the first week. Our clients love how easy it is. Setup took less than an hour.",
    rating: 5,
    metric: "20 new clients week 1",
  },
  {
    name: "Marcus Chen",
    role: "Head Stylist",
    company: "The Collective Hair Bar",
    initials: "MC",
    content:
      "Managing 8 stylists used to be chaos. Now I can see everyone's schedule at a glance, handle bookings, and send reminders from my phone.",
    rating: 5,
    metric: "8 stylists, 1 platform",
  },
  {
    name: "Elena Vasquez",
    role: "Independent Aesthetician",
    company: "Elena V. Beauty",
    initials: "EV",
    content:
      "As a solo freelancer, I needed something affordable but professional. The Starter plan has everything I need and my clients say the booking experience is seamless.",
    rating: 5,
    metric: "Solo to professional",
  },
  {
    name: "Tom Richards",
    role: "Operations Manager",
    company: "FitLife Physiotherapy",
    initials: "TR",
    content:
      "The analytics dashboard finally gave us visibility into which services drive the most revenue. We've optimized our offering and grown 30% year over year.",
    rating: 5,
    metric: "30% YoY growth",
  },
] as const;

const AVATAR_COLORS = [
  "bg-[var(--color-primary-100)] text-[var(--color-primary-700)]",
  "bg-purple-100 text-purple-700",
  "bg-emerald-100 text-emerald-700",
  "bg-amber-100 text-amber-700",
  "bg-rose-100 text-rose-700",
  "bg-cyan-100 text-cyan-700",
] as const;

export function Testimonials() {
  return (
    <Section aria-labelledby="testimonials-heading">
      <Container>
        <FadeIn className="mx-auto mb-14 max-w-2xl text-center">
          <SectionLabel className="mb-3">Customer stories</SectionLabel>
          <Heading as="h2" id="testimonials-heading" size="2xl" serif>
            Real businesses. Real results.
          </Heading>
          <Text muted className="mt-4">
            Join over 12,000 service businesses that use RandevuOnline to run smoother,
            earn more, and give clients an experience they remember.
          </Text>
        </FadeIn>

        {/* Testimonial grid */}
        <StaggerGroup className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((testimonial, index) => (
            <StaggerItem key={testimonial.name}>
              <article className="flex h-full flex-col gap-5 rounded-2xl border border-[var(--color-border)] bg-white p-6 shadow-[var(--shadow-sm)] transition-shadow duration-200 hover:shadow-[var(--shadow-lg)]">
                {/* Stars */}
                <div className="flex items-center gap-0.5" aria-label={`${testimonial.rating} stars`}>
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-amber-400 text-amber-400"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                {/* Metric badge */}
                <div className="inline-flex w-fit items-center rounded-full border border-[var(--color-primary-200)] bg-[var(--color-primary-50)] px-3 py-1 text-xs font-semibold text-[var(--color-primary-700)]">
                  {testimonial.metric}
                </div>

                {/* Quote */}
                <blockquote className="flex-1">
                  <p className="text-sm leading-relaxed text-[var(--color-fg-muted)]">
                    &ldquo;{testimonial.content}&rdquo;
                  </p>
                </blockquote>

                {/* Author */}
                <footer className="flex items-center gap-3 border-t border-[var(--color-border)] pt-4">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                      AVATAR_COLORS[index % AVATAR_COLORS.length]
                    }`}
                    aria-hidden="true"
                  >
                    {testimonial.initials}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[var(--color-fg)]">
                      {testimonial.name}
                    </p>
                    <p className="truncate text-xs text-[var(--color-fg-subtle)]">
                      {testimonial.role}, {testimonial.company}
                    </p>
                  </div>
                </footer>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>

        {/* Bottom social proof strip */}
        <FadeIn
          variant="fadeIn"
          className="mt-14 flex flex-wrap items-center justify-center gap-8 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-alt)] px-8 py-6"
        >
          {[
            { value: "4.9/5", label: "on Google" },
            { value: "4.8/5", label: "on Capterra" },
            { value: "4.9/5", label: "on G2" },
            { value: "97%", label: "would recommend" },
          ].map(({ value, label }) => (
            <div key={label} className="text-center">
              <p className="text-2xl font-bold text-[var(--color-fg)]">{value}</p>
              <p className="text-sm text-[var(--color-fg-muted)]">{label}</p>
            </div>
          ))}
        </FadeIn>
      </Container>
    </Section>
  );
}
