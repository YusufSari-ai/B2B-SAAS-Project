"use client";

import Link from "next/link";
import { ArrowRight, Star, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/typography";

const TRUST_STATS = [
  { value: "12,000+", label: "Businesses" },
  { value: "4.9/5", label: "Average rating" },
  { value: "60%", label: "Fewer no-shows" },
] as const;

const HERO_BULLETS = [
  "14-day free trial — no credit card required",
  "Set up in under 30 minutes",
  "Cancel anytime",
] as const;

// ─── Animation variants ────────────────────────────────────────────────────────
const ease = [0.25, 0.46, 0.45, 0.94] as const;

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease, delay },
  },
});

const mockupVariant = {
  hidden: { opacity: 0, y: 40, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease, delay: 0.55 },
  },
};

export function HeroSection() {
  return (
    <section
      className="relative overflow-hidden bg-[var(--color-surface)] pt-12 pb-0 md:pt-20"
      aria-label="Hero"
    >
      {/* Background radial gradient */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(99,102,241,0.12) 0%, transparent 70%)",
        }}
      />

      <Container>
        <div className="mx-auto max-w-4xl text-center">
          {/* Eyebrow badge */}
          <motion.div
            className="mb-6 flex justify-center"
            variants={fadeUp(0)}
            initial="hidden"
            animate="visible"
          >
            <Badge variant="primary" className="gap-2">
              <Star className="h-3 w-3 fill-current" aria-hidden="true" />
              Rated #1 Scheduling Software for Service Businesses
            </Badge>
          </motion.div>

          {/* Headline */}
          <motion.h1
            className="font-serif text-5xl font-black tracking-tighter text-[var(--color-fg)] sm:text-6xl lg:text-7xl text-balance"
            variants={fadeUp(0.1)}
            initial="hidden"
            animate="visible"
          >
            Stop losing revenue to{" "}
            <span className="gradient-text">empty appointment slots</span>
          </motion.h1>

          {/* Sub-headline */}
          <motion.p
            className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-[var(--color-fg-muted)] md:text-xl"
            variants={fadeUp(0.2)}
            initial="hidden"
            animate="visible"
          >
            RandevuOnline automates your bookings, slashes no-shows by 60%, and fills your
            calendar — so you earn more without working more.
          </motion.p>

          {/* CTA row */}
          <motion.div
            className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center"
            variants={fadeUp(0.3)}
            initial="hidden"
            animate="visible"
          >
            <Button variant="primary" size="xl" asChild>
              <Link href="/demo">
                Get a Free Demo
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
            </Button>
            <Button variant="outline" size="xl" asChild>
              <Link href="/pricing">View Pricing</Link>
            </Button>
          </motion.div>

          {/* Trust bullets */}
          <motion.ul
            className="mt-5 flex flex-col items-center gap-2 sm:flex-row sm:justify-center sm:gap-6"
            variants={fadeUp(0.38)}
            initial="hidden"
            animate="visible"
          >
            {HERO_BULLETS.map((bullet) => (
              <li
                key={bullet}
                className="flex items-center gap-1.5 text-sm text-[var(--color-fg-muted)]"
              >
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-[var(--color-success)]"
                  aria-hidden="true"
                />
                {bullet}
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Stats strip */}
        <motion.div
          className="mt-14 flex flex-col items-center gap-6 sm:flex-row sm:justify-center sm:gap-16"
          variants={fadeUp(0.46)}
          initial="hidden"
          animate="visible"
        >
          {TRUST_STATS.map(({ value, label }) => (
            <div key={label} className="text-center">
              <p className="text-3xl font-bold tracking-tight text-[var(--color-fg)] md:text-4xl">
                {value}
              </p>
              <p className="mt-1 text-sm text-[var(--color-fg-muted)]">{label}</p>
            </div>
          ))}
        </motion.div>

        {/* Hero mockup */}
        <motion.div
          className="relative mx-auto mt-16 max-w-5xl"
          variants={mockupVariant}
          initial="hidden"
          animate="visible"
        >
          {/* Outer glow */}
          <div
            className="pointer-events-none absolute -inset-4 rounded-3xl"
            aria-hidden="true"
            style={{
              background:
                "radial-gradient(ellipse 70% 60% at 50% 100%, rgba(99,102,241,0.15) 0%, transparent 70%)",
            }}
          />

          {/* Mockup container */}
          <div className="relative overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.14),0_0_0_1px_rgba(0,0,0,0.04)]">
            {/* Browser chrome */}
            <div className="flex items-center gap-2 border-b border-[var(--color-border)] bg-[var(--color-surface-alt)] px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-red-400" aria-hidden="true" />
              <span className="h-3 w-3 rounded-full bg-yellow-400" aria-hidden="true" />
              <span className="h-3 w-3 rounded-full bg-green-400" aria-hidden="true" />
              <div className="ml-4 flex-1 rounded-md bg-[var(--color-border)] px-3 py-1 text-xs text-[var(--color-fg-subtle)]">
                app.randevuonline.com/dashboard
              </div>
            </div>

            {/* Dashboard mockup */}
            <div className="bg-[var(--color-surface-alt)] p-5 md:p-8">
              {/* Top stats row */}
              <div className="mb-6 grid grid-cols-2 gap-3 md:grid-cols-4">
                {[
                  { label: "Today's Revenue", value: "₺3,240", change: "+18%", positive: true },
                  { label: "Appointments", value: "24", change: "+4", positive: true },
                  { label: "No-Shows", value: "1", change: "-3", positive: true },
                  { label: "New Clients", value: "6", change: "+2", positive: true },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl bg-white p-4 shadow-[var(--shadow-sm)]"
                  >
                    <p className="text-xs text-[var(--color-fg-subtle)]">{stat.label}</p>
                    <p className="mt-1 text-xl font-bold text-[var(--color-fg)]">{stat.value}</p>
                    <p
                      className={`mt-0.5 text-xs font-medium ${
                        stat.positive ? "text-[var(--color-success)]" : "text-[var(--color-error)]"
                      }`}
                    >
                      {stat.change} vs last week
                    </p>
                  </div>
                ))}
              </div>

              {/* Calendar + upcoming */}
              <div className="grid grid-cols-1 gap-3 md:grid-cols-[1fr_280px]">
                {/* Calendar grid */}
                <div className="rounded-xl bg-white p-4 shadow-[var(--shadow-sm)]">
                  <div className="mb-3 flex items-center justify-between">
                    <p className="text-sm font-semibold text-[var(--color-fg)]">April 2025</p>
                    <div className="flex gap-1">
                      {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
                        <div
                          key={d}
                          className="w-8 text-center text-xs font-medium text-[var(--color-fg-subtle)]"
                        >
                          {d}
                        </div>
                      ))}
                    </div>
                  </div>
                  {/* Appointment slots */}
                  <div className="flex flex-col gap-1.5">
                    {[
                      { time: "09:00", name: "Sarah M.", service: "Blowout", color: "bg-[var(--color-primary-100)] text-[var(--color-primary-700)] border-[var(--color-primary-200)]" },
                      { time: "10:30", name: "Emma T.", service: "Color & Cut", color: "bg-purple-50 text-purple-700 border-purple-200" },
                      { time: "12:00", name: "James O.", service: "Consultation", color: "bg-emerald-50 text-emerald-700 border-emerald-200" },
                      { time: "14:00", name: "Priya S.", service: "Deep Treatment", color: "bg-amber-50 text-amber-700 border-amber-200" },
                      { time: "15:30", name: "Marcus C.", service: "Style & Finish", color: "bg-[var(--color-primary-100)] text-[var(--color-primary-700)] border-[var(--color-primary-200)]" },
                    ].map((appt) => (
                      <div
                        key={appt.time}
                        className={`flex items-center gap-3 rounded-lg border px-3 py-2 ${appt.color}`}
                      >
                        <span className="w-10 shrink-0 text-xs font-semibold">{appt.time}</span>
                        <span className="truncate text-xs font-medium">{appt.name}</span>
                        <span className="ml-auto shrink-0 text-xs opacity-70">{appt.service}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Upcoming reminders */}
                <div className="rounded-xl bg-white p-4 shadow-[var(--shadow-sm)]">
                  <p className="mb-3 text-sm font-semibold text-[var(--color-fg)]">
                    Reminders Sent
                  </p>
                  <div className="flex flex-col gap-2">
                    {[
                      { name: "Sarah M.", time: "2h ago", status: "Confirmed" },
                      { name: "Emma T.", time: "4h ago", status: "Confirmed" },
                      { name: "James O.", time: "1d ago", status: "Confirmed" },
                      { name: "Priya S.", time: "1d ago", status: "Pending" },
                    ].map((r) => (
                      <div key={r.name} className="flex items-center gap-2">
                        <div className="h-7 w-7 rounded-full bg-[var(--color-primary-100)] flex items-center justify-center text-xs font-bold text-[var(--color-primary-700)]">
                          {r.name[0]}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="truncate text-xs font-medium text-[var(--color-fg)]">
                            {r.name}
                          </p>
                          <p className="text-xs text-[var(--color-fg-subtle)]">{r.time}</p>
                        </div>
                        <span
                          className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${
                            r.status === "Confirmed"
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-amber-50 text-amber-700"
                          }`}
                        >
                          {r.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
