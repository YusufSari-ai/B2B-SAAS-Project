import { test, expect } from "@playwright/test";

// ─── API mock helpers ─────────────────────────────────────────────────────────

const SUCCESS_RESPONSE = {
  success: true,
  data: { id: "demo-test-1", status: "PENDING" },
  message: "Your demo request has been received. We'll be in touch within 1 business hour.",
};

const ERROR_RESPONSE = {
  success: false,
  error: { code: "INTERNAL_ERROR", message: "An unexpected error occurred. Please try again." },
};

const RATE_LIMIT_RESPONSE = {
  success: false,
  error: { code: "RATE_LIMITED", message: "Too many requests. Please try again later." },
};

/** Intercept POST /api/demo and fulfill with the given payload */
async function mockDemoApi(
  page: Parameters<typeof test>[1] extends { page: infer P } ? P : never,
  status: number,
  body: object
) {
  await page.route("**/api/demo", (route) => {
    if (route.request().method() !== "POST") { route.continue(); return; }
    route.fulfill({
      status,
      contentType: "application/json",
      body: JSON.stringify(body),
    });
  });
}

// ─── Form helpers ─────────────────────────────────────────────────────────────

/** Fill all required demo form fields */
async function fillDemoForm(page: Parameters<typeof test>[1] extends { page: infer P } ? P : never) {
  await page.getByLabel("Full name").fill("Sarah Mitchell");
  await page.getByLabel("Work email").fill("sarah@bloombautystudio.com");
  await page.getByLabel("Business name").fill("Bloom Beauty Studio");

  // Radix Select — click trigger then pick an option from the portal
  await page.getByRole("combobox", { name: "Select business type" }).click();
  await page.getByRole("option", { name: "Hair & Beauty Salon" }).click();
}

// ─── Tests ────────────────────────────────────────────────────────────────────

test.describe("Demo form", () => {
  test("renders the form with all required fields", async ({ page }) => {
    await page.goto("/demo");

    await expect(page.getByRole("heading", { name: "Book your free demo" })).toBeVisible();
    await expect(page.getByLabel("Full name")).toBeVisible();
    await expect(page.getByLabel("Work email")).toBeVisible();
    await expect(page.getByLabel("Business name")).toBeVisible();
    await expect(page.getByRole("combobox", { name: "Select business type" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Book my free demo" })).toBeVisible();
  });

  test("shows validation errors when submitting an empty form", async ({ page }) => {
    await page.goto("/demo");

    await page.getByRole("button", { name: "Book my free demo" }).click();

    // All required-field errors must surface without a network request
    await expect(page.getByText("Name must be at least 2 characters")).toBeVisible();
    await expect(page.getByText("Please enter a valid email address")).toBeVisible();
    await expect(page.getByText("Business name is required")).toBeVisible();
  });

  test("shows a validation error for an invalid email", async ({ page }) => {
    await page.goto("/demo");

    await page.getByLabel("Full name").fill("Sarah");
    await page.getByLabel("Work email").fill("not-an-email");
    await page.getByRole("button", { name: "Book my free demo" }).click();

    await expect(page.getByText("Please enter a valid email address")).toBeVisible();
  });

  test("shows success state after successful submission", async ({ page }) => {
    await mockDemoApi(page, 201, SUCCESS_RESPONSE);
    await page.goto("/demo");
    await fillDemoForm(page);

    await page.getByRole("button", { name: "Book my free demo" }).click();

    // The form replaces itself with a success card
    await expect(page.getByRole("heading", { name: "Demo request received!" })).toBeVisible();
    // The form fields should no longer be present
    await expect(page.getByLabel("Full name")).not.toBeVisible();
  });

  test("'Submit another request' resets the form back to idle state", async ({ page }) => {
    await mockDemoApi(page, 201, SUCCESS_RESPONSE);
    await page.goto("/demo");
    await fillDemoForm(page);
    await page.getByRole("button", { name: "Book my free demo" }).click();
    await expect(page.getByRole("heading", { name: "Demo request received!" })).toBeVisible();

    await page.getByRole("button", { name: "Submit another request" }).click();

    await expect(page.getByRole("heading", { name: "Book your free demo" })).toBeVisible();
    await expect(page.getByLabel("Full name")).toBeVisible();
  });

  test("shows an error alert when the API returns a server error", async ({ page }) => {
    await mockDemoApi(page, 500, ERROR_RESPONSE);
    await page.goto("/demo");
    await fillDemoForm(page);

    await page.getByRole("button", { name: "Book my free demo" }).click();

    // The inline error paragraph should appear
    await expect(
      page.getByText("Something went wrong. Please try again or email us directly.")
    ).toBeVisible();
    // Form fields stay visible — user can retry
    await expect(page.getByLabel("Full name")).toBeVisible();
  });

  test("disables the submit button while submitting", async ({ page }) => {
    // Delay the mock response so we can observe the in-flight state
    await page.route("**/api/demo", async (route) => {
      await new Promise((r) => setTimeout(r, 300));
      route.fulfill({
        status: 201,
        contentType: "application/json",
        body: JSON.stringify(SUCCESS_RESPONSE),
      });
    });

    await page.goto("/demo");
    await fillDemoForm(page);

    await page.getByRole("button", { name: "Book my free demo" }).click();

    // Button should become disabled during submission
    await expect(page.getByRole("button", { name: /Submitting/ })).toBeDisabled();
    // Then resolve to success
    await expect(page.getByRole("heading", { name: "Demo request received!" })).toBeVisible();
  });

  test("accepts optional phone number and message fields", async ({ page }) => {
    let capturedBody = "";
    await page.route("**/api/demo", async (route) => {
      capturedBody = route.request().postData() ?? "";
      route.fulfill({
        status: 201,
        contentType: "application/json",
        body: JSON.stringify(SUCCESS_RESPONSE),
      });
    });

    await page.goto("/demo");
    await fillDemoForm(page);
    await page.getByLabel("Phone (optional)").fill("+90 555 000 0000");
    await page.getByLabel(/Anything specific/).fill("I have 5 staff members.");
    await page.getByRole("button", { name: "Book my free demo" }).click();

    await expect(page.getByRole("heading", { name: "Demo request received!" })).toBeVisible();

    const parsed = JSON.parse(capturedBody);
    expect(parsed.phone).toBe("+90 555 000 0000");
    expect(parsed.message).toBe("I have 5 staff members.");
  });

  test("does not include the honeypot field value in the submission", async ({ page }) => {
    let capturedBody = "";
    await page.route("**/api/demo", async (route) => {
      capturedBody = route.request().postData() ?? "";
      route.fulfill({
        status: 201,
        contentType: "application/json",
        body: JSON.stringify(SUCCESS_RESPONSE),
      });
    });

    await page.goto("/demo");
    await fillDemoForm(page);
    await page.getByRole("button", { name: "Book my free demo" }).click();
    await expect(page.getByRole("heading", { name: "Demo request received!" })).toBeVisible();

    const parsed = JSON.parse(capturedBody);
    // Honeypot must be absent or empty — never pre-filled by the form
    expect(parsed.website ?? "").toBe("");
  });

  test("shows rate-limit toast when API returns 429", async ({ page }) => {
    await mockDemoApi(page, 429, RATE_LIMIT_RESPONSE);
    await page.goto("/demo");
    await fillDemoForm(page);

    await page.getByRole("button", { name: "Book my free demo" }).click();

    await expect(page.getByText("Too many requests")).toBeVisible();
    // Form stays visible so the user can retry later
    await expect(page.getByRole("button", { name: "Book my free demo" })).toBeVisible();
  });
});
