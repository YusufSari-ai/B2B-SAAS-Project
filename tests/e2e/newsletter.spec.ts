import { test, expect } from "@playwright/test";

// ─── API mock helpers ─────────────────────────────────────────────────────────

const NEW_SUBSCRIBER = {
  success: true,
  data: { subscribed: true, alreadyActive: false, id: "sub-test-1" },
  message: "You're subscribed! Thanks for joining.",
};

const ALREADY_ACTIVE = {
  success: true,
  data: { subscribed: true, alreadyActive: true },
  message: "You're already subscribed. Thanks for your enthusiasm!",
};

const RATE_LIMIT = {
  success: false,
  error: { code: "RATE_LIMITED", message: "Too many requests. Please try again later." },
};

/** Intercept POST /api/newsletter with a fixed response */
async function mockNewsletterApi(
  page: Parameters<typeof test>[1] extends { page: infer P } ? P : never,
  status: number,
  body: object
) {
  await page.route("**/api/newsletter", (route) => {
    if (route.request().method() !== "POST") { route.continue(); return; }
    route.fulfill({
      status,
      contentType: "application/json",
      body: JSON.stringify(body),
    });
  });
}

// ─── Tests ────────────────────────────────────────────────────────────────────

/**
 * The newsletter form appears on the blog listing page.
 * We test it there because that is where real users encounter it.
 */
test.describe("Newsletter signup — blog page", () => {
  test("renders the newsletter form", async ({ page }) => {
    await page.goto("/blog");

    const form = page.getByRole("form", { name: "Newsletter signup" });
    await expect(form).toBeVisible();
    await expect(form.getByRole("textbox", { name: "Email address" })).toBeVisible();
    await expect(form.getByRole("button", { name: "Subscribe" })).toBeVisible();
  });

  test("shows a validation error when submitting an empty email", async ({ page }) => {
    await page.goto("/blog");

    await page.getByRole("form", { name: "Newsletter signup" })
      .getByRole("button", { name: "Subscribe" })
      .click();

    await expect(page.getByText("Please enter a valid email address")).toBeVisible();
  });

  test("shows a validation error for an invalid email format", async ({ page }) => {
    await page.goto("/blog");

    const form = page.getByRole("form", { name: "Newsletter signup" });
    await form.getByRole("textbox", { name: "Email address" }).fill("not-an-email");
    await form.getByRole("button", { name: "Subscribe" }).click();

    await expect(page.getByText("Please enter a valid email address")).toBeVisible();
  });

  test("shows success state after subscribing", async ({ page }) => {
    await mockNewsletterApi(page, 201, NEW_SUBSCRIBER);
    await page.goto("/blog");

    const form = page.getByRole("form", { name: "Newsletter signup" });
    await form.getByRole("textbox", { name: "Email address" }).fill("new@example.com");
    await form.getByRole("button", { name: "Subscribe" }).click();

    // Form is replaced by the success status message
    await expect(page.getByRole("status")).toBeVisible();
    await expect(page.getByText("You're subscribed! Check your inbox for a welcome note.")).toBeVisible();
    // Input field is gone
    await expect(form.getByRole("textbox", { name: "Email address" })).not.toBeVisible();
  });

  test("shows 'already subscribed' state for a duplicate email", async ({ page }) => {
    await mockNewsletterApi(page, 200, ALREADY_ACTIVE);
    await page.goto("/blog");

    const form = page.getByRole("form", { name: "Newsletter signup" });
    await form.getByRole("textbox", { name: "Email address" }).fill("existing@example.com");
    await form.getByRole("button", { name: "Subscribe" }).click();

    await expect(page.getByText("You're already subscribed — thanks for your enthusiasm!")).toBeVisible();
  });

  test("shows rate-limit toast and keeps form visible when 429 is returned", async ({ page }) => {
    await mockNewsletterApi(page, 429, RATE_LIMIT);
    await page.goto("/blog");

    const form = page.getByRole("form", { name: "Newsletter signup" });
    await form.getByRole("textbox", { name: "Email address" }).fill("user@example.com");
    await form.getByRole("button", { name: "Subscribe" }).click();

    await expect(page.getByText("Too many requests")).toBeVisible();
    // Form stays so the user can try again later
    await expect(form.getByRole("textbox", { name: "Email address" })).toBeVisible();
  });

  test("disables the button while submitting", async ({ page }) => {
    await page.route("**/api/newsletter", async (route) => {
      await new Promise((r) => setTimeout(r, 300));
      route.fulfill({
        status: 201,
        contentType: "application/json",
        body: JSON.stringify(NEW_SUBSCRIBER),
      });
    });

    await page.goto("/blog");

    const form = page.getByRole("form", { name: "Newsletter signup" });
    await form.getByRole("textbox", { name: "Email address" }).fill("user@example.com");
    await form.getByRole("button", { name: "Subscribe" }).click();

    // Button becomes disabled with aria-label "Subscribing…" during in-flight request
    await expect(page.getByRole("button", { name: "Subscribing…" })).toBeDisabled();
    await expect(page.getByText("You're subscribed! Check your inbox for a welcome note.")).toBeVisible();
  });

  test("does not include the honeypot field value in the request body", async ({ page }) => {
    let capturedBody = "";
    await page.route("**/api/newsletter", async (route) => {
      capturedBody = route.request().postData() ?? "";
      route.fulfill({
        status: 201,
        contentType: "application/json",
        body: JSON.stringify(NEW_SUBSCRIBER),
      });
    });

    await page.goto("/blog");
    const form = page.getByRole("form", { name: "Newsletter signup" });
    await form.getByRole("textbox", { name: "Email address" }).fill("user@example.com");
    await form.getByRole("button", { name: "Subscribe" }).click();
    await expect(page.getByText("You're subscribed! Check your inbox for a welcome note.")).toBeVisible();

    const parsed = JSON.parse(capturedBody);
    expect(parsed.website ?? "").toBe("");
  });
});
