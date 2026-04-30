import { defineConfig, devices } from "@playwright/test";

/**
 * Playwright E2E configuration.
 *
 * Tests intercept all API routes with page.route() so no real database is
 * needed. The Next.js dev server is started automatically if not already
 * running. On CI, a fresh server is always started.
 */
export default defineConfig({
  testDir: "./tests/e2e",
  /* Each test file gets its own browser context — no shared state */
  fullyParallel: true,
  /* Fail fast on CI */
  forbidOnly: !!process.env.CI,
  /* No retries — tests are deterministic because API calls are mocked */
  retries: 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: "list",

  use: {
    baseURL: "http://localhost:3000",
    /* Capture trace only on first retry — keeps the run clean */
    trace: "on-first-retry",
    /* Fail actions quickly rather than waiting 30 s for missing elements */
    actionTimeout: 10_000,
    navigationTimeout: 30_000,
  },

  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],

  webServer: {
    command: "npm run dev",
    url: "http://localhost:3000",
    /** Reuse an already-running dev server in local development */
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
    env: {
      /**
       * Provide a stub DATABASE_URL so Prisma's PrismaPg adapter can be
       * constructed without throwing.  None of our E2E tests reach the DB
       * (all API routes are intercepted by page.route()), but Next.js may
       * compile API route modules during warm-up which imports lib/db.ts.
       */
      DATABASE_URL: process.env.DATABASE_URL ?? "postgresql://stub:stub@localhost:5432/stub",
    },
  },
});
