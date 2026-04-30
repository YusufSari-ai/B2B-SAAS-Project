// ─── Constants ────────────────────────────────────────────────────────────────

export const NO_SHOW_RATE_BEFORE = 0.20;
export const NO_SHOW_RATE_AFTER = 0.08;
export const ONLINE_BOOKING_UPLIFT = 0.12;
export const MINUTES_SAVED_PER_BOOKING = 3;
export const STAFF_HOURLY_RATE = 150; // ₺
export const PLAN_COST = 79; // ₺/month

// ─── Types ────────────────────────────────────────────────────────────────────

export interface SavingsResult {
  noShowSavings: number;
  onlineBookingRevenue: number;
  timeSavings: number;
  totalMonthlySavings: number;
  annualSavings: number;
  roi: number;
  hoursSaved: number;
}

// ─── Pure calculation function ────────────────────────────────────────────────

export function calculateSavings(
  monthlyRevenue: number,
  avgTransaction: number,
  monthlyTransactions: number
): SavingsResult {
  const noShowsBeforePerMonth = monthlyTransactions * NO_SHOW_RATE_BEFORE;
  const noShowsAfterPerMonth = monthlyTransactions * NO_SHOW_RATE_AFTER;
  const recoveredBookings = noShowsBeforePerMonth - noShowsAfterPerMonth;
  const noShowSavings = recoveredBookings * avgTransaction;

  const additionalBookings = monthlyTransactions * ONLINE_BOOKING_UPLIFT;
  const onlineBookingRevenue = additionalBookings * avgTransaction;

  const minutesSavedPerMonth = monthlyTransactions * MINUTES_SAVED_PER_BOOKING;
  const hoursSavedPerMonth = minutesSavedPerMonth / 60;
  const timeSavings = hoursSavedPerMonth * STAFF_HOURLY_RATE;

  const totalMonthlySavings = noShowSavings + onlineBookingRevenue + timeSavings;
  const annualSavings = totalMonthlySavings * 12;

  const roi = ((totalMonthlySavings - PLAN_COST) / PLAN_COST) * 100;

  return {
    noShowSavings: Math.round(noShowSavings),
    onlineBookingRevenue: Math.round(onlineBookingRevenue),
    timeSavings: Math.round(timeSavings),
    totalMonthlySavings: Math.round(totalMonthlySavings),
    annualSavings: Math.round(annualSavings),
    roi: Math.round(roi),
    hoursSaved: Math.round(hoursSavedPerMonth),
  };
}
