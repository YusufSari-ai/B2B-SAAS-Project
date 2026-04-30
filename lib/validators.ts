/**
 * Server-side Zod validation schemas for API routes.
 * Separate from lib/validations.ts (client-side form schemas).
 */

import { z } from "zod";

// ─── Shared field definitions ─────────────────────────────────────────────────

const nameField = z
  .string({ error: "Name is required" })
  .min(2, "Name must be at least 2 characters")
  .max(100, "Name must be at most 100 characters");

const emailField = z
  .string({ error: "Email is required" })
  .email("Invalid email address")
  .max(254, "Email is too long");

const phoneField = z
  .string()
  .max(30, "Phone number is too long")
  .optional();

const messageField = z
  .string()
  .max(2000, "Message must be at most 2000 characters")
  .optional();

/**
 * Honeypot: accept any string — the route handler silently drops the request
 * when this field is non-empty, without signalling an error to the sender.
 * Rejecting here with a 422 would tell bots their submission was detected.
 */
const honeypotField = z.string().optional();

// ─── POST /api/demo ───────────────────────────────────────────────────────────

export const demoRequestApiSchema = z.object({
  name: nameField,
  email: emailField,
  company: z
    .string({ error: "Business name is required" })
    .min(1, "Business name is required")
    .max(150, "Business name is too long"),
  phone: phoneField,
  businessType: z.enum(["salon", "spa", "clinic", "freelancer", "other"] as const, {
    error: "Invalid business type",
  }),
  message: messageField,
  website: honeypotField, // honeypot field name — render as hidden in form
});

export type DemoRequestApiInput = z.infer<typeof demoRequestApiSchema>;

// ─── POST /api/contact ────────────────────────────────────────────────────────

export const contactApiSchema = z.object({
  name: nameField,
  email: emailField,
  company: z
    .string()
    .max(150, "Company name is too long")
    .optional(),
  message: z
    .string({ error: "Message is required" })
    .min(10, "Message must be at least 10 characters")
    .max(2000, "Message must be at most 2000 characters"),
  website: honeypotField,
});

export type ContactApiInput = z.infer<typeof contactApiSchema>;

// ─── POST /api/newsletter ─────────────────────────────────────────────────────

export const newsletterApiSchema = z.object({
  email: emailField,
  website: honeypotField,
});

export type NewsletterApiInput = z.infer<typeof newsletterApiSchema>;

// ─── Validation helper ────────────────────────────────────────────────────────

import type { ZodSchema } from "zod";

interface ParseResult<T> {
  success: true;
  data: T;
}
interface ParseFailure {
  success: false;
  message: string;
}

export function parseBody<T>(
  schema: ZodSchema<T>,
  body: unknown
): ParseResult<T> | ParseFailure {
  const result = schema.safeParse(body);
  if (result.success) {
    return { success: true, data: result.data };
  }

  // Return the first issue message — safe for clients
  const firstIssue = result.error.issues[0];
  const message = firstIssue?.message ?? "Validation failed";
  return { success: false, message };
}
