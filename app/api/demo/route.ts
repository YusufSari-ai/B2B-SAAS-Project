import { type NextRequest } from "next/server";
import { db } from "@/lib/db";
import { rateLimit } from "@/lib/rate-limit";
import { parseBody, demoRequestApiSchema } from "@/lib/validators";
import { sanitizeText, sanitizeEmail, sanitizePhone } from "@/lib/sanitize";
import {
  created,
  badRequest,
  unprocessable,
  tooManyRequests,
  serverError,
} from "@/lib/api-response";

export async function POST(request: NextRequest) {
  // ── Rate limit: 5 demo requests per IP per 10 minutes ────────────────────
  const rl = await rateLimit(request, {
    limit: 5,
    windowMs: 10 * 60 * 1000,
    scope: "api:demo",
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
  const parsed = parseBody(demoRequestApiSchema, rawBody);
  if (!parsed.success) {
    return unprocessable(parsed.message);
  }

  // ── Honeypot check ────────────────────────────────────────────────────────
  if (parsed.data.website) {
    // Silently accept but do not persist — bots should not get an error signal
    return created(
      { id: "ignored", status: "PENDING" },
      "Demo request received."
    );
  }

  // ── Sanitize ──────────────────────────────────────────────────────────────
  // website (honeypot) already verified above; omit from DB fields
  const { website: _website, ...fields } = parsed.data; // eslint-disable-line @typescript-eslint/no-unused-vars
  const safe = {
    name: sanitizeText(fields.name),
    email: sanitizeEmail(fields.email),
    company: sanitizeText(fields.company),
    phone: fields.phone ? sanitizePhone(fields.phone) : undefined,
    businessType: fields.businessType,
    message: fields.message ? sanitizeText(fields.message) : undefined,
  };

  // ── Persist ───────────────────────────────────────────────────────────────
  try {
    const record = await db.demoRequest.create({
      data: {
        name: safe.name,
        email: safe.email,
        company: safe.company,
        phone: safe.phone,
        businessType: safe.businessType,
        message: safe.message,
        status: "PENDING",
      },
      select: { id: true, status: true, createdAt: true },
    });

    return created(
      { id: record.id, status: record.status },
      "Your demo request has been received. We'll be in touch within 1 business hour."
    );
  } catch (err) {
    console.error("[POST /api/demo]", err);
    return serverError();
  }
}
