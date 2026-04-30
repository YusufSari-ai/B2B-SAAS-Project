/**
 * Rate limiting helper.
 *
 * Strategy:
 *   - If UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN are set → Redis sliding window
 *   - Otherwise → in-memory sliding window (safe for dev; resets on process restart)
 *
 * Usage:
 *   const result = await rateLimit(request, { limit: 5, windowMs: 60_000 });
 *   if (!result.allowed) return tooManyRequests();
 */

import type { NextRequest } from "next/server";

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  resetAt: number; // Unix ms
}

export interface RateLimitOptions {
  /** Max requests per window. Default: 10 */
  limit?: number;
  /** Window size in milliseconds. Default: 60_000 (1 min) */
  windowMs?: number;
  /**
   * Unique scope added to the key — use route path to isolate limits per endpoint.
   * Default: "global"
   */
  scope?: string;
}

// ─── IP extraction ────────────────────────────────────────────────────────────

function getIp(request: NextRequest): string {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() ??
    request.headers.get("x-real-ip") ??
    "unknown"
  );
}

// ─── In-memory fallback ───────────────────────────────────────────────────────

interface MemoryRecord {
  count: number;
  resetAt: number;
}

const memoryStore = new Map<string, MemoryRecord>();

// Prune stale entries every 5 minutes to prevent unbounded growth
if (typeof setInterval !== "undefined") {
  setInterval(() => {
    const now = Date.now();
    for (const [key, record] of memoryStore.entries()) {
      if (now > record.resetAt) memoryStore.delete(key);
    }
  }, 5 * 60 * 1000).unref?.();
}

function memoryRateLimit(
  key: string,
  limit: number,
  windowMs: number
): RateLimitResult {
  const now = Date.now();
  const record = memoryStore.get(key);

  if (!record || now > record.resetAt) {
    const resetAt = now + windowMs;
    memoryStore.set(key, { count: 1, resetAt });
    return { allowed: true, remaining: limit - 1, resetAt };
  }

  if (record.count >= limit) {
    return { allowed: false, remaining: 0, resetAt: record.resetAt };
  }

  record.count++;
  return { allowed: true, remaining: limit - record.count, resetAt: record.resetAt };
}

// ─── Redis-based rate limit ───────────────────────────────────────────────────

async function redisRateLimit(
  key: string,
  limit: number,
  windowMs: number
): Promise<RateLimitResult> {
  const url = process.env.UPSTASH_REDIS_REST_URL!;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN!;
  const windowSec = Math.ceil(windowMs / 1000);

  try {
    // INCR + EXPIRE via Upstash REST pipeline
    const pipeline = [
      ["INCR", key],
      ["TTL", key],
    ];

    const res = await fetch(`${url}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(pipeline),
      cache: "no-store",
    });

    if (!res.ok) throw new Error(`Redis pipeline failed: ${res.status}`);

    const results = (await res.json()) as [{ result: number }, { result: number }];
    const count = results[0].result;
    const ttl = results[1].result;

    // Set TTL only on first request
    if (count === 1) {
      await fetch(`${url}/expire/${encodeURIComponent(key)}/${windowSec}`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
      });
    }

    const resetAt = ttl > 0 ? Date.now() + ttl * 1000 : Date.now() + windowMs;
    const remaining = Math.max(0, limit - count);
    return { allowed: count <= limit, remaining, resetAt };
  } catch (err) {
    // If Redis fails, fail open (allow request) to avoid blocking legit traffic
    console.error("[rate-limit] Redis error, failing open:", err);
    return { allowed: true, remaining: limit, resetAt: Date.now() + windowMs };
  }
}

// ─── Public API ───────────────────────────────────────────────────────────────

const useRedis =
  typeof process !== "undefined" &&
  !!process.env.UPSTASH_REDIS_REST_URL &&
  !!process.env.UPSTASH_REDIS_REST_TOKEN;

export async function rateLimit(
  request: NextRequest,
  options: RateLimitOptions = {}
): Promise<RateLimitResult> {
  const { limit = 10, windowMs = 60_000, scope = "global" } = options;
  const ip = getIp(request);
  const key = `rl:${scope}:${ip}`;

  if (useRedis) {
    return redisRateLimit(key, limit, windowMs);
  }
  return memoryRateLimit(key, limit, windowMs);
}
