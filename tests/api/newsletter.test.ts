import { describe, it, expect, vi, beforeEach } from "vitest";
import { makeRequest, RL_ALLOW, RL_DENY, body } from "./_helpers";

// ─── Mocks ────────────────────────────────────────────────────────────────────

const { mockFindUnique, mockCreate, mockUpdate, mockRateLimit } = vi.hoisted(() => ({
  mockFindUnique: vi.fn(),
  mockCreate: vi.fn(),
  mockUpdate: vi.fn(),
  mockRateLimit: vi.fn(),
}));

vi.mock("next/server", () => ({
  NextResponse: {
    json: (b: unknown, init?: { status?: number }) => ({ status: init?.status ?? 200, _body: b }),
  },
}));

vi.mock("@/lib/db", () => ({
  db: {
    newsletterSubscriber: {
      findUnique: mockFindUnique,
      create: mockCreate,
      update: mockUpdate,
    },
  },
}));

vi.mock("@/lib/rate-limit", () => ({ rateLimit: mockRateLimit }));

import { POST } from "@/app/api/newsletter/route";

// ─── Valid payload ────────────────────────────────────────────────────────────

const validBody = { email: "sub@example.com" };

beforeEach(() => {
  vi.clearAllMocks();
  mockRateLimit.mockResolvedValue(RL_ALLOW);
  mockFindUnique.mockResolvedValue(null);
  mockCreate.mockResolvedValue({ id: "sub-1" });
});

// ─── Tests ────────────────────────────────────────────────────────────────────

describe("POST /api/newsletter", () => {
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
    it("returns 422 for missing email", async () => {
      const res = await POST(makeRequest({}));
      expect(res.status).toBe(422);
    });

    it("returns 422 for invalid email format", async () => {
      const res = await POST(makeRequest({ email: "not-an-email" }));
      expect(res.status).toBe(422);
    });
  });

  describe("honeypot", () => {
    it("silently accepts and does NOT persist when website field is filled", async () => {
      const res = await POST(makeRequest({ ...validBody, website: "http://spam.com" }));
      expect(res.status).toBe(201);
      expect(body(res).data.subscribed).toBe(true);
      expect(mockCreate).not.toHaveBeenCalled();
    });
  });

  describe("new subscriber", () => {
    it("returns 201 and creates a new subscriber", async () => {
      const res = await POST(makeRequest(validBody));
      expect(res.status).toBe(201);
      expect(body(res).success).toBe(true);
      expect(body(res).data.subscribed).toBe(true);
      expect(body(res).data.alreadyActive).toBe(false);
      expect(mockCreate).toHaveBeenCalledTimes(1);
    });

    it("lowercases the email before persisting", async () => {
      await POST(makeRequest({ email: "USER@EXAMPLE.COM" }));
      expect(mockCreate).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({ email: "user@example.com" }),
        })
      );
    });
  });

  describe("already active subscriber", () => {
    it("returns 200 without creating or updating a record", async () => {
      mockFindUnique.mockResolvedValue({ id: "sub-existing", status: "ACTIVE" });
      const res = await POST(makeRequest(validBody));
      expect(res.status).toBe(200);
      expect(body(res).data.subscribed).toBe(true);
      expect(body(res).data.alreadyActive).toBe(true);
      expect(mockCreate).not.toHaveBeenCalled();
      expect(mockUpdate).not.toHaveBeenCalled();
    });
  });

  describe("reactivating unsubscribed", () => {
    it("returns 200 and updates status to ACTIVE", async () => {
      mockFindUnique.mockResolvedValue({ id: "sub-old", status: "UNSUBSCRIBED" });
      mockUpdate.mockResolvedValue({ id: "sub-old", status: "ACTIVE" });
      const res = await POST(makeRequest(validBody));
      expect(res.status).toBe(200);
      expect(body(res).data.subscribed).toBe(true);
      expect(body(res).data.alreadyActive).toBe(false);
      expect(mockUpdate).toHaveBeenCalledWith(
        expect.objectContaining({ data: { status: "ACTIVE" } })
      );
      expect(mockCreate).not.toHaveBeenCalled();
    });
  });

  describe("database error", () => {
    it("returns 500 when findUnique throws", async () => {
      mockFindUnique.mockRejectedValue(new Error("DB error"));
      const res = await POST(makeRequest(validBody));
      expect(res.status).toBe(500);
      expect(body(res).error.code).toBe("INTERNAL_ERROR");
    });

    it("returns 500 when create throws", async () => {
      mockCreate.mockRejectedValue(new Error("Constraint violation"));
      const res = await POST(makeRequest(validBody));
      expect(res.status).toBe(500);
    });
  });
});
