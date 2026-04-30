import { type NextRequest } from "next/server";
import { db } from "@/lib/db";
import { rateLimit } from "@/lib/rate-limit";
import { parseBody, newsletterApiSchema } from "@/lib/validators";
import { sanitizeEmail } from "@/lib/sanitize";
import {
  ok,
  created,
  badRequest,
  unprocessable,
  tooManyRequests,
  serverError,
} from "@/lib/api-response";

export async function POST(request: NextRequest) {
  // ── Rate limit: 3 signups per IP per 5 minutes ────────────────────────────
  const rl = await rateLimit(request, {
    limit: 3,
    windowMs: 5 * 60 * 1000,
    scope: "api:newsletter",
  });
  if (!rl.allowed) return tooManyRequests();

  // ── Parse body ────────────────────────────────────────────────────────────
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return badRequest("Request body must be valid JSON", "INVALID_JSON");
  }

  // ── Validate ──────────────────────────────────────────────────────────────
  const parsed = parseBody(newsletterApiSchema, rawBody);
  if (!parsed.success) {
    return unprocessable(parsed.message);
  }

  // ── Honeypot check ────────────────────────────────────────────────────────
  if (parsed.data.website) {
    return created(
      { subscribed: true, alreadyActive: false },
      "You're subscribed!"
    );
  }

  // ── Sanitize ──────────────────────────────────────────────────────────────
  const email = sanitizeEmail(parsed.data.email);

  // ── Upsert subscriber ─────────────────────────────────────────────────────
  try {
    const existing = await db.newsletterSubscriber.findUnique({
      where: { email },
      select: { id: true, status: true },
    });

    if (existing) {
      if (existing.status === "ACTIVE") {
        // Already subscribed — success, no duplicate
        return ok(
          { subscribed: true, alreadyActive: true },
          "You're already subscribed. Thanks for your enthusiasm!"
        );
      }

      // Was unsubscribed — reactivate
      await db.newsletterSubscriber.update({
        where: { email },
        data: { status: "ACTIVE" },
      });

      return ok(
        { subscribed: true, alreadyActive: false },
        "Welcome back! You've been re-subscribed."
      );
    }

    // New subscriber
    const record = await db.newsletterSubscriber.create({
      data: { email, status: "ACTIVE" },
      select: { id: true },
    });

    return created(
      { subscribed: true, alreadyActive: false, id: record.id },
      "You're subscribed! Thanks for joining."
    );
  } catch (err) {
    console.error("[POST /api/newsletter]", err);
    return serverError();
  }
}
