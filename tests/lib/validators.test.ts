import { describe, it, expect } from "vitest";
import {
  parseBody,
  demoRequestApiSchema,
  contactApiSchema,
  newsletterApiSchema,
} from "@/lib/validators";

// ─── parseBody ─────────────────────────────────────────────────────────────────

describe("parseBody", () => {
  it("returns success: true with parsed data on valid input", () => {
    const result = parseBody(newsletterApiSchema, { email: "user@example.com" });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.email).toBe("user@example.com");
    }
  });

  it("returns success: false with a message on invalid input", () => {
    const result = parseBody(newsletterApiSchema, { email: "not-an-email" });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(typeof result.message).toBe("string");
      expect(result.message.length).toBeGreaterThan(0);
    }
  });

  it("returns success: false for missing required fields", () => {
    const result = parseBody(newsletterApiSchema, {});
    expect(result.success).toBe(false);
  });
});

// ─── demoRequestApiSchema ─────────────────────────────────────────────────────

describe("demoRequestApiSchema", () => {
  const validDemo = {
    name: "Jane Doe",
    email: "jane@example.com",
    company: "Acme Salon",
    businessType: "salon" as const,
  };

  it("accepts a valid payload", () => {
    const r = parseBody(demoRequestApiSchema, validDemo);
    expect(r.success).toBe(true);
  });

  it("accepts optional phone and message", () => {
    const r = parseBody(demoRequestApiSchema, {
      ...validDemo,
      phone: "+90 555 000 0000",
      message: "Hello",
    });
    expect(r.success).toBe(true);
  });

  it("rejects missing name", () => {
    const r = parseBody(demoRequestApiSchema, { ...validDemo, name: undefined });
    expect(r.success).toBe(false);
  });

  it("rejects name shorter than 2 chars", () => {
    const r = parseBody(demoRequestApiSchema, { ...validDemo, name: "A" });
    expect(r.success).toBe(false);
  });

  it("rejects invalid email", () => {
    const r = parseBody(demoRequestApiSchema, { ...validDemo, email: "bad" });
    expect(r.success).toBe(false);
  });

  it("rejects invalid businessType", () => {
    const r = parseBody(demoRequestApiSchema, { ...validDemo, businessType: "bakery" });
    expect(r.success).toBe(false);
  });

  it("accepts all valid businessType values", () => {
    const types = ["salon", "spa", "clinic", "freelancer", "other"] as const;
    for (const businessType of types) {
      const r = parseBody(demoRequestApiSchema, { ...validDemo, businessType });
      expect(r.success).toBe(true);
    }
  });

  it("accepts any website value (honeypot is handled at route level, not schema level)", () => {
    // The schema passes it through; the route handler silently drops the request
    // when website is non-empty so bots don't receive an error signal.
    const r = parseBody(demoRequestApiSchema, { ...validDemo, website: "http://bot.com" });
    expect(r.success).toBe(true);
  });

  it("accepts empty honeypot website field", () => {
    const r = parseBody(demoRequestApiSchema, { ...validDemo, website: "" });
    expect(r.success).toBe(true);
  });
});

// ─── contactApiSchema ─────────────────────────────────────────────────────────

describe("contactApiSchema", () => {
  const validContact = {
    name: "John Smith",
    email: "john@example.com",
    message: "This is a test message that is long enough.",
  };

  it("accepts a valid payload", () => {
    const r = parseBody(contactApiSchema, validContact);
    expect(r.success).toBe(true);
  });

  it("accepts optional company", () => {
    const r = parseBody(contactApiSchema, { ...validContact, company: "ACME Inc." });
    expect(r.success).toBe(true);
  });

  it("rejects message shorter than 10 chars", () => {
    const r = parseBody(contactApiSchema, { ...validContact, message: "Short" });
    expect(r.success).toBe(false);
  });

  it("rejects missing message", () => {
    const r = parseBody(contactApiSchema, { name: "John", email: "john@example.com" });
    expect(r.success).toBe(false);
  });

  it("rejects invalid email", () => {
    const r = parseBody(contactApiSchema, { ...validContact, email: "not-email" });
    expect(r.success).toBe(false);
  });
});

// ─── newsletterApiSchema ──────────────────────────────────────────────────────

describe("newsletterApiSchema", () => {
  it("accepts valid email", () => {
    const r = parseBody(newsletterApiSchema, { email: "sub@example.com" });
    expect(r.success).toBe(true);
  });

  it("rejects invalid email", () => {
    const r = parseBody(newsletterApiSchema, { email: "bad-email" });
    expect(r.success).toBe(false);
  });

  it("rejects missing email", () => {
    const r = parseBody(newsletterApiSchema, {});
    expect(r.success).toBe(false);
  });

  it("accepts non-empty honeypot at schema level (route handles silent drop)", () => {
    const r = parseBody(newsletterApiSchema, { email: "sub@example.com", website: "spam" });
    expect(r.success).toBe(true);
  });
});
