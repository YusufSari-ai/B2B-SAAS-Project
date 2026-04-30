import { vi } from "vitest";
import type { NextRequest } from "next/server";

/**
 * Build a minimal NextRequest stand-in for route handler tests.
 * Pass `body` as an object to have json() resolve with it,
 * or pass `throwJson: true` to simulate a parse error.
 */
export function makeRequest(
  body: unknown,
  options: { throwJson?: boolean; ip?: string } = {}
): NextRequest {
  return {
    json: options.throwJson
      ? () => Promise.reject(new SyntaxError("Unexpected token"))
      : () => Promise.resolve(body),
    headers: {
      get: (key: string) =>
        key === "x-forwarded-for" ? (options.ip ?? "127.0.0.1") : null,
    },
  } as unknown as NextRequest;
}

/** Allowed rate-limit result */
export const RL_ALLOW = { allowed: true, remaining: 4, resetAt: Date.now() + 60_000 };

/** Denied rate-limit result */
export const RL_DENY = { allowed: false, remaining: 0, resetAt: Date.now() + 60_000 };

/**
 * Extract the response body from our NextResponse shim.
 * The shim attaches the raw body as `_body`.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function body(res: any): any {
  return res._body;
}

/** Mark a mock as unused (suppress TS errors in beforeEach reset calls) */
export { vi };
