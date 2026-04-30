import { describe, it, expect, vi, beforeEach } from "vitest";
import { makeRequest, RL_ALLOW, RL_DENY, body } from "./_helpers";

// ─── Mocks (vi.hoisted prevents TDZ errors when factory is hoisted) ───────────

const { mockCreate, mockRateLimit } = vi.hoisted(() => ({
  mockCreate: vi.fn(),
  mockRateLimit: vi.fn(),
}));

vi.mock("next/server", () => ({
  NextResponse: {
    json: (b: unknown, init?: { status?: number }) => ({ status: init?.status ?? 200, _body: b }),
  },
}));

vi.mock("@/lib/db", () => ({ db: { demoRequest: { create: mockCreate } } }));
vi.mock("@/lib/rate-limit", () => ({ rateLimit: mockRateLimit }));

import { POST } from "@/app/api/demo/route";

// ─── Valid payload ────────────────────────────────────────────────────────────

const validBody = {
  name: "Jane Doe",
  email: "jane@example.com",
  company: "Acme Salon",
  businessType: "salon",
};

beforeEach(() => {
  vi.clearAllMocks();
  mockRateLimit.mockResolvedValue(RL_ALLOW);
  mockCreate.mockResolvedValue({ id: "demo-1", status: "PENDING", createdAt: new Date() });
});

// ─── Tests ────────────────────────────────────────────────────────────────────

describe("POST /api/demo", () => {
  describe("rate limiting", () => {
    it("returns 429 when rate limit is exceeded", async () => {
      mockRateLimit.mockResolvedValue(RL_DENY);
      const res = await POST(makeRequest(validBody));
      expect(res.status).toBe(429);
      expect(body(res).success).toBe(false);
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
      expect(body(res).success).toBe(false);
    });

    it("returns 422 for name shorter than 2 chars", async () => {
      const res = await POST(makeRequest({ ...validBody, name: "A" }));
      expect(res.status).toBe(422);
    });

    it("returns 422 for invalid email", async () => {
      const res = await POST(makeRequest({ ...validBody, email: "not-email" }));
      expect(res.status).toBe(422);
    });

    it("returns 422 for invalid businessType", async () => {
      const res = await POST(makeRequest({ ...validBody, businessType: "bakery" }));
      expect(res.status).toBe(422);
    });

    it("returns 422 for missing company", async () => {
      const res = await POST(makeRequest({ ...validBody, company: undefined }));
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

    it("proceeds normally when website field is absent", async () => {
      await POST(makeRequest(validBody));
      expect(mockCreate).toHaveBeenCalledTimes(1);
    });

    it("proceeds normally when website field is empty string", async () => {
      await POST(makeRequest({ ...validBody, website: "" }));
      expect(mockCreate).toHaveBeenCalledTimes(1);
    });
  });

  describe("success", () => {
    it("returns 201 with id and status on valid request", async () => {
      const res = await POST(makeRequest(validBody));
      expect(res.status).toBe(201);
      expect(body(res).success).toBe(true);
      expect(body(res).data.id).toBe("demo-1");
      expect(body(res).data.status).toBe("PENDING");
    });

    it("calls db.demoRequest.create with sanitized fields and status=PENDING", async () => {
      await POST(makeRequest({ ...validBody, name: "  Jane  " }));
      expect(mockCreate).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({
            name: "Jane",
            email: "jane@example.com",
            status: "PENDING",
          }),
        })
      );
    });

    it("accepts optional phone and message", async () => {
      const res = await POST(
        makeRequest({ ...validBody, phone: "+90 555 000 0000", message: "Test message" })
      );
      expect(res.status).toBe(201);
    });
  });

  describe("database error", () => {
    it("returns 500 when db.create throws", async () => {
      mockCreate.mockRejectedValue(new Error("DB connection lost"));
      const res = await POST(makeRequest(validBody));
      expect(res.status).toBe(500);
      expect(body(res).error.code).toBe("INTERNAL_ERROR");
    });
  });
});
