import { type NextRequest } from "next/server";
import { db } from "@/lib/db";
import { rateLimit } from "@/lib/rate-limit";
import { parseBody, contactApiSchema } from "@/lib/validators";
import { sanitizeText, sanitizeEmail } from "@/lib/sanitize";
import {
  created,
  badRequest,
  unprocessable,
  tooManyRequests,
  serverError,
} from "@/lib/api-response";

export async function POST(request: NextRequest) {
  // ── Rate limit: 5 contact submissions per IP per 10 minutes ──────────────
  const rl = await rateLimit(request, {
    limit: 5,
    windowMs: 10 * 60 * 1000,
    scope: "api:contact",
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
  const parsed = parseBody(contactApiSchema, rawBody);
  if (!parsed.success) {
    return unprocessable(parsed.message);
  }

  // ── Honeypot check ────────────────────────────────────────────────────────
  if (parsed.data.website) {
    return created(
      { id: "ignored", status: "NEW" },
      "Message received. We'll be in touch shortly."
    );
  }

  // ── Sanitize ──────────────────────────────────────────────────────────────
  // website (honeypot) already verified above; omit from DB fields
  const { website: _website, ...fields } = parsed.data; // eslint-disable-line @typescript-eslint/no-unused-vars
  const safe = {
    name: sanitizeText(fields.name),
    email: sanitizeEmail(fields.email),
    company: fields.company ? sanitizeText(fields.company) : undefined,
    message: sanitizeText(fields.message),
  };

  // ── Persist ───────────────────────────────────────────────────────────────
  try {
    const record = await db.lead.create({
      data: {
        name: safe.name,
        email: safe.email,
        company: safe.company,
        message: safe.message,
        source: "contact",
        status: "NEW",
      },
      select: { id: true, status: true, createdAt: true },
    });

    return created(
      { id: record.id, status: record.status },
      "Message received. We'll get back to you within 1 business day."
    );
  } catch (err) {
    console.error("[POST /api/contact]", err);
    return serverError();
  }
}
