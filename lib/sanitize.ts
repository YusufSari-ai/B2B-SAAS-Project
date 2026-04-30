/**
 * Server-side input sanitization helpers.
 * Call these BEFORE storing any user input in the database.
 * All functions are pure — they return a new string, never mutate.
 */

// Characters that are safe in all contexts — used to strip control characters
const CONTROL_CHAR_RE = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g;

// Very simple HTML tag stripper (no HTML parser needed for plain text fields)
const HTML_TAG_RE = /<[^>]*>/g;

// Collapse sequences of whitespace/newlines to single space
const WHITESPACE_RE = /\s+/g;

/**
 * Sanitize a plain-text string field:
 * - Strip HTML tags
 * - Strip control characters
 * - Trim and collapse internal whitespace
 */
export function sanitizeText(input: string): string {
  return input
    .replace(HTML_TAG_RE, "")
    .replace(CONTROL_CHAR_RE, "")
    .trim()
    .replace(WHITESPACE_RE, " ");
}

/**
 * Sanitize a multiline text field (preserve single newlines, strip HTML).
 */
export function sanitizeMultiline(input: string): string {
  return input
    .replace(HTML_TAG_RE, "")
    .replace(CONTROL_CHAR_RE, "")
    .split("\n")
    .map((line) => line.trim())
    .join("\n")
    .trim()
    // Collapse more than 2 consecutive blank lines
    .replace(/\n{3,}/g, "\n\n");
}

/**
 * Normalize and sanitize an email address.
 */
export function sanitizeEmail(input: string): string {
  return input.trim().toLowerCase().replace(CONTROL_CHAR_RE, "");
}

/**
 * Sanitize a phone number — keep only digits, spaces, +, -, (, )
 */
export function sanitizePhone(input: string): string {
  return input.replace(/[^\d\s+\-().]/g, "").trim();
}

/**
 * Sanitize a full form payload with named string fields.
 * Pass a map of field names to their sanitizer function.
 */
export function sanitizeFields<T extends Record<string, string | undefined | null>>(
  data: T,
  rules: Partial<Record<keyof T, (v: string) => string>>
): T {
  const result = { ...data } as T;
  for (const key in rules) {
    const value = data[key];
    if (typeof value === "string") {
      const fn = rules[key];
      if (fn) {
        (result as Record<string, unknown>)[key] = fn(value);
      }
    }
  }
  return result;
}
