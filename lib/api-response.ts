import { NextResponse } from "next/server";

// ─── Response shapes ──────────────────────────────────────────────────────────

export interface ApiSuccess<T = Record<string, unknown>> {
  success: true;
  data: T;
  message: string;
}

export interface ApiError {
  success: false;
  error: {
    code: string;
    message: string;
  };
}

export type ApiResponse<T = Record<string, unknown>> = ApiSuccess<T> | ApiError;

// ─── Helpers ──────────────────────────────────────────────────────────────────

export function ok<T = Record<string, unknown>>(
  data: T,
  message = "Request successful",
  status = 200
): NextResponse<ApiSuccess<T>> {
  return NextResponse.json({ success: true, data, message }, { status });
}

export function created<T = Record<string, unknown>>(
  data: T,
  message = "Created successfully"
): NextResponse<ApiSuccess<T>> {
  return ok(data, message, 201);
}

export function badRequest(
  message = "Invalid request",
  code = "BAD_REQUEST"
): NextResponse<ApiError> {
  return NextResponse.json(
    { success: false, error: { code, message } },
    { status: 400 }
  );
}

export function unprocessable(
  message = "Validation failed",
  code = "VALIDATION_ERROR"
): NextResponse<ApiError> {
  return NextResponse.json(
    { success: false, error: { code, message } },
    { status: 422 }
  );
}

export function tooManyRequests(
  message = "Too many requests. Please try again later.",
  code = "RATE_LIMITED"
): NextResponse<ApiError> {
  return NextResponse.json(
    { success: false, error: { code, message } },
    { status: 429 }
  );
}

export function notFound(
  message = "Not found",
  code = "NOT_FOUND"
): NextResponse<ApiError> {
  return NextResponse.json(
    { success: false, error: { code, message } },
    { status: 404 }
  );
}

export function serverError(
  code = "INTERNAL_ERROR"
): NextResponse<ApiError> {
  // Never expose internal error details to clients
  return NextResponse.json(
    {
      success: false,
      error: {
        code,
        message: "An unexpected error occurred. Please try again.",
      },
    },
    { status: 500 }
  );
}

export function conflict(
  message = "Conflict",
  code = "CONFLICT"
): NextResponse<ApiError> {
  return NextResponse.json(
    { success: false, error: { code, message } },
    { status: 409 }
  );
}
