import { describe, it, expect } from "vitest";
import {
  calculateSavings,
  NO_SHOW_RATE_BEFORE,
  NO_SHOW_RATE_AFTER,
  ONLINE_BOOKING_UPLIFT,
  MINUTES_SAVED_PER_BOOKING,
  STAFF_HOURLY_RATE,
  PLAN_COST,
} from "@/lib/calculate-savings";

describe("calculateSavings", () => {
  it("returns all expected keys", () => {
    const result = calculateSavings(50000, 500, 100);
    expect(result).toHaveProperty("noShowSavings");
    expect(result).toHaveProperty("onlineBookingRevenue");
    expect(result).toHaveProperty("timeSavings");
    expect(result).toHaveProperty("totalMonthlySavings");
    expect(result).toHaveProperty("annualSavings");
    expect(result).toHaveProperty("roi");
    expect(result).toHaveProperty("hoursSaved");
  });

  it("calculates noShowSavings correctly", () => {
    // 100 transactions, ₺500 avg, 20%-8%=12% recovery rate
    const result = calculateSavings(50000, 500, 100);
    expect(result.noShowSavings).toBe(Math.round(100 * (NO_SHOW_RATE_BEFORE - NO_SHOW_RATE_AFTER) * 500));
    // = 100 * 0.12 * 500 = 6000
    expect(result.noShowSavings).toBe(6000);
  });

  it("calculates onlineBookingRevenue correctly", () => {
    const result = calculateSavings(50000, 500, 100);
    expect(result.onlineBookingRevenue).toBe(Math.round(100 * ONLINE_BOOKING_UPLIFT * 500));
    // = 100 * 0.12 * 500 = 6000
    expect(result.onlineBookingRevenue).toBe(6000);
  });

  it("calculates timeSavings correctly", () => {
    const result = calculateSavings(50000, 500, 100);
    const hoursSaved = (100 * MINUTES_SAVED_PER_BOOKING) / 60;
    expect(result.timeSavings).toBe(Math.round(hoursSaved * STAFF_HOURLY_RATE));
    // = (300/60) * 150 = 5 * 150 = 750
    expect(result.timeSavings).toBe(750);
    expect(result.hoursSaved).toBe(Math.round(hoursSaved));
  });

  it("calculates totalMonthlySavings as sum of components", () => {
    const result = calculateSavings(50000, 500, 100);
    expect(result.totalMonthlySavings).toBe(
      result.noShowSavings + result.onlineBookingRevenue + result.timeSavings
    );
  });

  it("calculates annualSavings as 12x monthly", () => {
    const result = calculateSavings(50000, 500, 100);
    // annualSavings is computed from the unrounded monthly total, so check it's close
    expect(result.annualSavings).toBeCloseTo(result.totalMonthlySavings * 12, -1);
  });

  it("calculates ROI relative to plan cost", () => {
    const result = calculateSavings(50000, 500, 100);
    const expectedRoi = Math.round(((result.totalMonthlySavings - PLAN_COST) / PLAN_COST) * 100);
    expect(result.roi).toBe(expectedRoi);
  });

  it("returns integer values (Math.round applied)", () => {
    const result = calculateSavings(50000, 333, 77);
    expect(Number.isInteger(result.noShowSavings)).toBe(true);
    expect(Number.isInteger(result.onlineBookingRevenue)).toBe(true);
    expect(Number.isInteger(result.timeSavings)).toBe(true);
    expect(Number.isInteger(result.totalMonthlySavings)).toBe(true);
    expect(Number.isInteger(result.annualSavings)).toBe(true);
    expect(Number.isInteger(result.roi)).toBe(true);
    expect(Number.isInteger(result.hoursSaved)).toBe(true);
  });

  it("returns zero values for zero transactions", () => {
    const result = calculateSavings(0, 0, 0);
    expect(result.noShowSavings).toBe(0);
    expect(result.onlineBookingRevenue).toBe(0);
    expect(result.timeSavings).toBe(0);
    expect(result.totalMonthlySavings).toBe(0);
    expect(result.annualSavings).toBe(0);
    expect(result.hoursSaved).toBe(0);
  });

  it("scales linearly with transaction count", () => {
    const r1 = calculateSavings(50000, 500, 100);
    const r2 = calculateSavings(100000, 500, 200);
    expect(r2.noShowSavings).toBe(r1.noShowSavings * 2);
    expect(r2.onlineBookingRevenue).toBe(r1.onlineBookingRevenue * 2);
    expect(r2.timeSavings).toBe(r1.timeSavings * 2);
    expect(r2.totalMonthlySavings).toBe(r1.totalMonthlySavings * 2);
  });

  it("scales linearly with average transaction value", () => {
    const r1 = calculateSavings(50000, 500, 100);
    const r2 = calculateSavings(100000, 1000, 100);
    expect(r2.noShowSavings).toBe(r1.noShowSavings * 2);
    expect(r2.onlineBookingRevenue).toBe(r1.onlineBookingRevenue * 2);
    // timeSavings does not depend on avgTransaction
    expect(r2.timeSavings).toBe(r1.timeSavings);
  });
});
