import { CheckCircle2 } from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { SectionLabel, Heading, Text } from "@/components/ui/typography";

const SHOWCASE_ITEMS = [
  {
    eyebrow: "Smart scheduling",
    title: "Your calendar, finally under control",
    description:
      "View your entire team's schedule in one place. Drag-and-drop appointments, block time off, and let clients book the exact slot that works for them — all in real time.",
    bullets: [
      "Drag-and-drop calendar interface",
      "Multi-staff, multi-location view",
      "Buffer time between appointments",
      "Recurring appointment support",
    ],
    mockup: "calendar",
  },
  {
    eyebrow: "Automated reminders",
    title: "Never hear 'I forgot' again",
    description:
      "Our intelligent reminder system sends personalized SMS and email confirmations at exactly the right time. Clients confirm, cancel, or reschedule without calling you.",
    bullets: [
      "Customizable message templates",
      "Automated 48h and 2h reminders",
      "One-click confirmation links",
      "Smart follow-up after no-shows",
    ],
    mockup: "reminders",
  },
  {
    eyebrow: "Revenue analytics",
    title: "Grow with data, not guesswork",
    description:
      "Understand every corner of your business. See which services drive the most revenue, track client retention, and spot trends before they become problems.",
    bullets: [
      "Real-time revenue dashboard",
      "Client retention reports",
      "Staff performance tracking",
      "Month-over-month comparisons",
    ],
    mockup: "analytics",
  },
] as const;

// Inline CSS mockups to avoid needing real images
function CalendarMockup() {
  return (
    <div className="rounded-xl bg-white p-5 shadow-[var(--shadow-md)]">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-[var(--color-primary-500)]" />
          <span className="text-sm font-semibold text-[var(--color-fg)]">Today — Mon, 28 Apr</span>
        </div>
        <div className="flex gap-2">
          <div className="h-7 w-16 rounded-md bg-[var(--color-surface-alt)]" />
          <div className="h-7 w-7 rounded-md bg-[var(--color-primary-600)]" />
        </div>
      </div>
      <div className="grid grid-cols-[48px_1fr] gap-3">
        {["09:00","10:00","11:00","12:00","13:00","14:00","15:00"].map((time, i) => (
          <React.Fragment key={time}>
            <span className="text-right text-xs text-[var(--color-fg-subtle)] pt-1">{time}</span>
            <div className={`h-9 rounded-lg ${
              [0,2,4,6].includes(i)
                ? i === 0
                  ? "bg-[var(--color-primary-100)] border border-[var(--color-primary-300)] flex items-center px-3"
                  : i === 2
                  ? "bg-purple-50 border border-purple-200 flex items-center px-3"
                  : i === 4
                  ? "bg-emerald-50 border border-emerald-200 flex items-center px-3"
                  : "bg-amber-50 border border-amber-200 flex items-center px-3"
                : "bg-[var(--color-surface-alt)]"
            }`}>
              {[0,2,4,6].includes(i) && (
                <span className="truncate text-xs font-medium text-[var(--color-fg)]">
                  {["Sarah M. · Blowout","Emma T. · Color & Cut","Priya S. · Deep Treatment","Marcus C. · Style"][i/2]}
                </span>
              )}
            </div>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

function RemindersMockup() {
  return (
    <div className="rounded-xl bg-white p-5 shadow-[var(--shadow-md)]">
      <p className="mb-4 text-sm font-semibold text-[var(--color-fg)]">Reminder Queue</p>
      <div className="flex flex-col gap-3">
        {[
          { name: "Sarah M.", time: "Tomorrow 09:00", channel: "SMS", status: "sent", action: "Confirmed ✓" },
          { name: "Emma T.", time: "Tomorrow 10:30", channel: "Email", status: "sent", action: "Confirmed ✓" },
          { name: "Priya S.", time: "Tomorrow 14:00", channel: "SMS", status: "pending", action: "Sending in 2h" },
          { name: "Marcus C.", time: "Tomorrow 15:30", channel: "Email", status: "pending", action: "Sending in 4h" },
        ].map((r) => (
          <div
            key={r.name}
            className="flex items-center gap-3 rounded-lg border border-[var(--color-border)] p-3"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary-100)] text-xs font-bold text-[var(--color-primary-700)]">
              {r.name[0]}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-[var(--color-fg)]">{r.name}</p>
              <p className="text-xs text-[var(--color-fg-subtle)]">{r.time}</p>
            </div>
            <div className="flex flex-col items-end gap-1">
              <span className={`text-xs rounded-full px-2 py-0.5 font-medium ${
                r.channel === "SMS"
                  ? "bg-blue-50 text-blue-700"
                  : "bg-amber-50 text-amber-700"
              }`}>{r.channel}</span>
              <span className={`text-xs ${r.status === "sent" ? "text-emerald-600" : "text-[var(--color-fg-subtle)]"}`}>
                {r.action}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AnalyticsMockup() {
  const bars = [60, 80, 55, 90, 75, 95, 70, 85, 100, 80, 92, 88];
  return (
    <div className="rounded-xl bg-white p-5 shadow-[var(--shadow-md)]">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-xs text-[var(--color-fg-subtle)]">Revenue (last 12 months)</p>
          <p className="text-xl font-bold text-[var(--color-fg)]">₺284,400</p>
          <p className="text-xs font-medium text-emerald-600">+31% vs last year</p>
        </div>
        <div className="rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
          +₺67,200
        </div>
      </div>
      {/* Bar chart */}
      <div className="flex items-end gap-1.5 h-24">
        {bars.map((h, i) => (
          <div key={i} className="flex-1 flex flex-col justify-end">
            <div
              className={`rounded-t-sm transition-all ${
                i === bars.length - 1
                  ? "bg-[var(--color-primary-600)]"
                  : "bg-[var(--color-primary-200)]"
              }`}
              style={{ height: `${h}%` }}
            />
          </div>
        ))}
      </div>
      <div className="mt-1 flex justify-between text-xs text-[var(--color-fg-subtle)]">
        <span>May</span><span>Apr</span>
      </div>
    </div>
  );
}

import React from "react";

const MOCKUP_MAP = {
  calendar: CalendarMockup,
  reminders: RemindersMockup,
  analytics: AnalyticsMockup,
} as const;

export function ProductShowcase() {
  return (
    <Section
      className="bg-[var(--color-surface-dark)] text-[var(--color-fg-inverse)]"
      aria-labelledby="showcase-heading"
    >
      <Container>
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <SectionLabel dark className="mb-3">
            Product walkthrough
          </SectionLabel>
          <Heading as="h2" id="showcase-heading" size="2xl" serif className="text-white">
            Built for the way service businesses actually work
          </Heading>
          <Text className="mt-4 text-white/60">
            Every feature was designed in collaboration with salon owners, spa directors,
            and clinic managers. This is what they asked for.
          </Text>
        </div>

        <div className="flex flex-col gap-24">
          {SHOWCASE_ITEMS.map((item, index) => {
            const MockupComponent = MOCKUP_MAP[item.mockup];
            const isReversed = index % 2 === 1;

            return (
              <div
                key={item.title}
                className={`grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
                  isReversed ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                {/* Text */}
                <div>
                  <SectionLabel dark className="mb-3">
                    {item.eyebrow}
                  </SectionLabel>
                  <h3 className="font-serif text-3xl font-bold tracking-tight text-white md:text-4xl text-balance">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-white/60">
                    {item.description}
                  </p>
                  <ul className="mt-6 flex flex-col gap-2.5" role="list">
                    {item.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3">
                        <CheckCircle2
                          className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-primary-400)]"
                          aria-hidden="true"
                        />
                        <span className="text-sm text-white/70">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Mockup */}
                <div className="rounded-2xl border border-white/10 bg-[var(--color-surface-dark-alt)] p-4 md:p-6">
                  <MockupComponent />
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
