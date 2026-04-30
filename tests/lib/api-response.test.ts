import { describe, it, expect, vi } from "vitest";

// ─── Mock next/server ─────────────────────────────────────────────────────────
// NextResponse is a Web API wrapper unavailable in the Node test environment.
// Provide a minimal shim that mirrors json() behaviour.
vi.mock("next/server", () => ({
  NextResponse: {
    json: (body: unknown, init?: { status?: number }) => ({
      status: init?.status ?? 200,
      _body: body,
    }),
  },
}));

import {
  ok,
  created,
  badRequest,
  unprocessable,
  tooManyRequests,
  notFound,
  serverError,
  conflict,
} from "@/lib/api-response";

// ─── Helper ───────────────────────────────────────────────────────────────────

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function body(res: any) {
  return res._body;
}

// ─── Tests ────────────────────────────────────────────────────────────────────

describe("ok", () => {
  it("returns status 200 by default", () => {
    expect(ok({ foo: "bar" }).status).toBe(200);
  });

  it("returns success: true with data and message", () => {
    const b = body(ok({ id: 1 }, "Done"));
    expect(b.success).toBe(true);
    expect(b.data).toEqual({ id: 1 });
    expect(b.message).toBe("Done");
  });

  it("accepts a custom status", () => {
    expect(ok({}, "ok", 202).status).toBe(202);
  });
});

describe("created", () => {
  it("returns status 201", () => {
    expect(created({ id: "abc" }).status).toBe(201);
  });

  it("returns success: true", () => {
    expect(body(created({})).success).toBe(true);
  });
});

describe("badRequest", () => {
  it("returns status 400", () => {
    expect(badRequest().status).toBe(400);
  });

  it("returns success: false with default code BAD_REQUEST", () => {
    const b = body(badRequest());
    expect(b.success).toBe(false);
    expect(b.error.code).toBe("BAD_REQUEST");
  });

  it("uses provided message and code", () => {
    const b = body(badRequest("Bad JSON", "INVALID_JSON"));
    expect(b.error.message).toBe("Bad JSON");
    expect(b.error.code).toBe("INVALID_JSON");
  });
});

describe("unprocessable", () => {
  it("returns status 422", () => {
    expect(unprocessable().status).toBe(422);
  });

  it("returns VALIDATION_ERROR code by default", () => {
    expect(body(unprocessable()).error.code).toBe("VALIDATION_ERROR");
  });

  it("includes provided message", () => {
    expect(body(unprocessable("Email is invalid")).error.message).toBe("Email is invalid");
  });
});

describe("tooManyRequests", () => {
  it("returns status 429", () => {
    expect(tooManyRequests().status).toBe(429);
  });

  it("returns RATE_LIMITED code", () => {
    expect(body(tooManyRequests()).error.code).toBe("RATE_LIMITED");
  });
});

describe("notFound", () => {
  it("returns status 404", () => {
    expect(notFound().status).toBe(404);
  });

  it("returns NOT_FOUND code", () => {
    expect(body(notFound()).error.code).toBe("NOT_FOUND");
  });
});

describe("serverError", () => {
  it("returns status 500", () => {
    expect(serverError().status).toBe(500);
  });

  it("returns INTERNAL_ERROR code", () => {
    const b = body(serverError());
    expect(b.error.code).toBe("INTERNAL_ERROR");
    expect(typeof b.error.message).toBe("string");
  });
});

describe("conflict", () => {
  it("returns status 409", () => {
    expect(conflict().status).toBe(409);
  });

  it("returns CONFLICT code", () => {
    expect(body(conflict()).error.code).toBe("CONFLICT");
  });
});
