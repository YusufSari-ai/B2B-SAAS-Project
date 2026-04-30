"use client";

import * as React from "react";
import { TrendingUp, DollarSign, Calendar, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Container, Section } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { SectionLabel, Heading, Text } from "@/components/ui/typography";

// ─── Calculation logic ────────────────────────────────────────────────────────
import { calculateSavings } from "@/lib/calculate-savings";

function formatCurrency(value: number) {
  return new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "TRY",
    maximumFractionDigits: 0,
  }).format(value);
}

// ─── Animated number hook ─────────────────────────────────────────────────────
/**
 * Smoothly counts from the previous value to `target` using rAF.
 * Respects prefers-reduced-motion: skips animation when enabled.
 * Uses a ref to track the current displayed value so interrupted
 * animations continue from wherever they stopped.
 */
function useAnimatedNumber(target: number, duration = 420): number {
  const [displayed, setDisplayed] = React.useState(target);
  // Always reflects the current rendered value (safe to read in effects)
  const displayedRef = React.useRef(target);
  const frameIdRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      displayedRef.current = target;
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setDisplayed(target);
      return;
    }

    // Cancel any in-progress animation; start from current rendered value
    if (frameIdRef.current !== null) {
      cancelAnimationFrame(frameIdRef.current);
      frameIdRef.current = null;
    }

    const from = displayedRef.current;
    if (from === target) return;

    let startTime: number | null = null;

    const tick = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic: decelerates as it approaches target
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(from + (target - from) * eased);

      displayedRef.current = current;
      setDisplayed(current);

      if (progress < 1) {
        frameIdRef.current = requestAnimationFrame(tick);
      } else {
        frameIdRef.current = null;
      }
    };

    frameIdRef.current = requestAnimationFrame(tick);

    return () => {
      if (frameIdRef.current !== null) {
        cancelAnimationFrame(frameIdRef.current);
        frameIdRef.current = null;
      }
    };
  }, [target, duration]);

  return displayed;
}

// ─── Animated value display ───────────────────────────────────────────────────
interface AnimatedValueProps {
  value: number;
  format: (v: number) => string;
  className?: string;
  duration?: number;
}

function AnimatedValue({ value, format, className, duration }: AnimatedValueProps) {
  const animated = useAnimatedNumber(value, duration);
  return (
    // tabular-nums prevents layout shift as digit widths change during animation
    <span className={`tabular-nums ${className ?? ""}`}>
      {format(animated)}
    </span>
  );
}

// ─── Slider Component ─────────────────────────────────────────────────────────
interface SliderInputProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  format: (v: number) => string;
  onChange: (v: number) => void;
  id: string;
}

function SliderInput({ label, value, min, max, step, format, onChange, id }: SliderInputProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <label htmlFor={id} className="text-sm font-medium text-[var(--color-fg)]">
          {label}
        </label>
        <span className="tabular-nums rounded-lg bg-[var(--color-primary-50)] px-3 py-1 text-sm font-semibold text-[var(--color-primary-700)]">
          {format(value)}
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-2 w-full cursor-pointer appearance-none rounded-full bg-[var(--color-border)] accent-[var(--color-primary-600)]"
        aria-valuenow={value}
        aria-valuemin={min}
        aria-valuemax={max}
      />
      <div className="flex justify-between text-xs text-[var(--color-fg-subtle)]">
        <span>{format(min)}</span>
        <span>{format(max)}</span>
      </div>
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────
export function SavingsCalculator() {
  const [monthlyRevenue, setMonthlyRevenue] = React.useState(50000);
  const [avgTransaction, setAvgTransaction] = React.useState(500);
  const [monthlyTransactions, setMonthlyTransactions] = React.useState(100);

  const results = calculateSavings(monthlyRevenue, avgTransaction, monthlyTransactions);

  return (
    <Section
      className="bg-[var(--color-surface-alt)]"
      aria-labelledby="calculator-heading"
    >
      <Container>
        {/* Header */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <SectionLabel className="mb-3">ROI Calculator</SectionLabel>
          <Heading as="h2" id="calculator-heading" size="2xl" serif>
            See exactly how much you&apos;ll earn back
          </Heading>
          <Text muted className="mt-4">
            Adjust the sliders to match your business. Our calculator uses real industry
            data to estimate your monthly and annual return on investment.
          </Text>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1fr] lg:gap-10 items-start">
          {/* Inputs panel */}
          <div className="rounded-2xl border border-[var(--color-border)] bg-white p-6 shadow-[var(--shadow-md)] md:p-8">
            <h3 className="mb-6 text-lg font-semibold text-[var(--color-fg)]">
              Your Business
            </h3>
            <div className="flex flex-col gap-8">
              <SliderInput
                id="monthly-revenue"
                label="Monthly Revenue"
                value={monthlyRevenue}
                min={5000}
                max={500000}
                step={5000}
                format={formatCurrency}
                onChange={setMonthlyRevenue}
              />
              <SliderInput
                id="avg-transaction"
                label="Average Transaction Value"
                value={avgTransaction}
                min={50}
                max={5000}
                step={50}
                format={formatCurrency}
                onChange={setAvgTransaction}
              />
              <SliderInput
                id="monthly-transactions"
                label="Monthly Appointments"
                value={monthlyTransactions}
                min={10}
                max={1000}
                step={10}
                format={(v) => `${v}`}
                onChange={setMonthlyTransactions}
              />
            </div>
          </div>

          {/* Results panel */}
          <div className="flex flex-col gap-4">
            {/* Headline result */}
            <div
              className="rounded-2xl p-6 md:p-8 text-white"
              style={{
                background: "linear-gradient(135deg, var(--color-primary-600) 0%, var(--color-primary-800) 100%)",
              }}
            >
              <p className="text-sm font-medium text-white/70">Estimated Annual Savings</p>
              <p className="mt-1 text-5xl font-black tracking-tight">
                <AnimatedValue value={results.annualSavings} format={formatCurrency} />
              </p>
              <p className="mt-2 text-sm text-white/70">
                <AnimatedValue value={results.totalMonthlySavings} format={formatCurrency} />
                {"/month · "}
                <AnimatedValue
                  value={results.roi}
                  format={(v) => `${v}×`}
                />
                {" ROI"}
              </p>

              <div className="mt-6 border-t border-white/20 pt-5">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-white/60">
                  Breakdown
                </p>
                <div className="flex flex-col gap-2.5">
                  {[
                    {
                      icon: Calendar,
                      label: "No-show recovery",
                      value: results.noShowSavings,
                    },
                    {
                      icon: TrendingUp,
                      label: "Online booking uplift",
                      value: results.onlineBookingRevenue,
                    },
                    {
                      icon: DollarSign,
                      label: "Staff time savings",
                      value: results.timeSavings,
                    },
                  ].map(({ icon: Icon, label, value }) => (
                    <div key={label} className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2 text-sm text-white/80">
                        <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                        {label}
                      </div>
                      <AnimatedValue
                        value={value}
                        format={formatCurrency}
                        className="text-sm font-semibold text-white"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Hours saved */}
            <div className="rounded-2xl border border-[var(--color-border)] bg-white p-5 shadow-[var(--shadow-sm)]">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--color-primary-100)]">
                  <AnimatedValue
                    value={results.hoursSaved}
                    format={(v) => `${v}h`}
                    className="text-xl font-black text-[var(--color-primary-700)]"
                  />
                </div>
                <div>
                  <p className="font-semibold text-[var(--color-fg)]">
                    <AnimatedValue
                      value={results.hoursSaved}
                      format={(v) => `${v}`}
                      className="tabular-nums"
                    />{" "}
                    hours saved per month
                  </p>
                  <p className="text-sm text-[var(--color-fg-muted)]">
                    Time freed from manual scheduling and follow-ups
                  </p>
                </div>
              </div>
            </div>

            {/* CTA */}
            <Button variant="primary" size="lg" className="w-full" asChild>
              <Link href="/demo">
                Get my free demo
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <p className="text-center text-xs text-[var(--color-fg-subtle)]">
              Based on aggregate data from 12,000+ businesses. Individual results vary.
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
