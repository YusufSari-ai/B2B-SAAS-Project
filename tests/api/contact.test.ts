import { describe, it, expect, vi, beforeEach } from "vitest";
import { makeRequest, RL_ALLOW, RL_DENY, body } from "./_helpers";

// ─── Mocks ────────────────────────────────────────────────────────────────────

const { mockCreate, mockRateLimit } = vi.hoisted(() => ({
  mockCreate: vi.fn(),
  mockRateLimit: vi.fn(),
}));

vi.mock("next/server", () => ({
  NextResponse: {
    json: (b: unknown, init?: { status?: number }) => ({ status: init?.status ?? 200, _body: b }),
  },
}));

vi.mock("@/lib/db", () => ({ db: { lead: { create: mockCreate } } }));
vi.mock("@/lib/rate-limit", () => ({ rateLimit: mockRateLimit }));

import { POST } from "@/app/api/contact/route";

// ─── Valid payload ────────────────────────────────────────────────────────────

const validBody = {
  name: "John Smith",
  email: "john@example.com",
  message: "This is a long enough test message.",
};

beforeEach(() => {
  vi.clearAllMocks();
  mockRateLimit.mockResolvedValue(RL_ALLOW);
  mockCreate.mockResolvedValue({ id: "lead-1", status: "NEW", createdAt: new Date() });
});

// ─── Tests ────────────────────────────────────────────────────────────────────

describe("POST /api/contact", () => {
  describe("rate limiting", () => {
    it("returns 429 when rate limit is exceeded", async () => {
      mockRateLimit.mockResolvedValue(RL_DENY);
      const res = await POST(makeRequest(validBody));
      expect(res.status).toBe(429);
      expect(body(res).error.code).toBe("RATE_LIMITED");
    });
  });

  describe("body parsing", () => {
    it("returns 400 for non-JSON body", async () => {
      const res = await POST(makeRequest(null, { throwJson: true }));
      expect(res.status).toBe(400);
      expect(body(res).error.code).toBe("INVALID_JSON");
    });
  });

  describe("validation", () => {
    it("returns 422 for missing name", async () => {
      const res = await POST(makeRequest({ ...validBody, name: undefined }));
      expect(res.status).toBe(422);
    });

    it("returns 422 for invalid email", async () => {
      const res = await POST(makeRequest({ ...validBody, email: "bad" }));
      expect(res.status).toBe(422);
    });

    it("returns 422 for message shorter than 10 chars", async () => {
      const res = await POST(makeRequest({ ...validBody, message: "Short" }));
      expect(res.status).toBe(422);
    });

    it("returns 422 for missing message", async () => {
      const res = await POST(makeRequest({ name: "John", email: "john@example.com" }));
      expect(res.status).toBe(422);
    });
  });

  describe("honeypot", () => {
    it("silently accepts and does NOT persist when website field is filled", async () => {
      const res = await POST(makeRequest({ ...validBody, website: "http://spam.com" }));
      expect(res.status).toBe(201);
      expect(body(res).data.id).toBe("ignored");
      expect(mockCreate).not.toHaveBeenCalled();
    });
  });

  describe("success", () => {
    it("returns 201 with id and status", async () => {
      const res = await POST(makeRequest(validBody));
      expect(res.status).toBe(201);
      expect(body(res).success).toBe(true);
      expect(body(res).data.id).toBe("lead-1");
    });

    it("calls db.lead.create with source=contact and status=NEW", async () => {
      await POST(makeRequest(validBody));
      expect(mockCreate).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({
            source: "contact",
            status: "NEW",
          }),
        })
      );
    });

    it("sanitizes name before persisting", async () => {
      await POST(makeRequest({ ...validBody, name: "  <b>John</b>  " }));
      expect(mockCreate).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({ name: "John" }),
        })
      );
    });

    it("accepts optional company field", async () => {
      const res = await POST(makeRequest({ ...validBody, company: "Acme Inc." }));
      expect(res.status).toBe(201);
      expect(mockCreate).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({ company: "Acme Inc." }),
        })
      );
    });
  });

  describe("database error", () => {
    it("returns 500 when db.create throws", async () => {
      mockCreate.mockRejectedValue(new Error("DB down"));
      const res = await POST(makeRequest(validBody));
      expect(res.status).toBe(500);
      expect(body(res).error.code).toBe("INTERNAL_ERROR");
    });
  });
});
