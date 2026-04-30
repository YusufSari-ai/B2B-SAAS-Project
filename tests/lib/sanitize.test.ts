import { describe, it, expect } from "vitest";
import {
  sanitizeText,
  sanitizeMultiline,
  sanitizeEmail,
  sanitizePhone,
} from "@/lib/sanitize";

describe("sanitizeText", () => {
  it("strips HTML tags (preserves inner text)", () => {
    // Tags are stripped; inner text content is preserved
    expect(sanitizeText("<script>alert(1)</script>hello")).toBe("alert(1)hello");
    expect(sanitizeText("<b>bold</b>")).toBe("bold");
    // Self-closing tags with no inner text → empty
    expect(sanitizeText("<img src=x onerror=alert(1)>")).toBe("");
  });

  it("strips control characters (no replacement)", () => {
    // Control chars are removed without inserting a space
    expect(sanitizeText("hello\x00world")).toBe("helloworld");
    expect(sanitizeText("foo\x1Fbar")).toBe("foobar");
  });

  it("trims leading and trailing whitespace", () => {
    expect(sanitizeText("  hello  ")).toBe("hello");
  });

  it("collapses internal whitespace to single space", () => {
    expect(sanitizeText("hello   world")).toBe("hello world");
    expect(sanitizeText("a\t\tb")).toBe("a b");
  });

  it("returns empty string for empty input", () => {
    expect(sanitizeText("")).toBe("");
  });

  it("passes clean text through unchanged", () => {
    expect(sanitizeText("John Doe")).toBe("John Doe");
  });
});

describe("sanitizeMultiline", () => {
  it("strips HTML tags", () => {
    expect(sanitizeMultiline("<b>bold</b>\nline2")).toBe("bold\nline2");
  });

  it("preserves single newlines", () => {
    expect(sanitizeMultiline("line1\nline2")).toBe("line1\nline2");
  });

  it("collapses 3+ consecutive blank lines to 2", () => {
    expect(sanitizeMultiline("a\n\n\n\nb")).toBe("a\n\nb");
  });

  it("trims each line", () => {
    expect(sanitizeMultiline("  line1  \n  line2  ")).toBe("line1\nline2");
  });
});

describe("sanitizeEmail", () => {
  it("lowercases the email", () => {
    expect(sanitizeEmail("User@Example.COM")).toBe("user@example.com");
  });

  it("trims whitespace", () => {
    expect(sanitizeEmail("  user@example.com  ")).toBe("user@example.com");
  });

  it("strips control characters", () => {
    expect(sanitizeEmail("user\x00@example.com")).toBe("user@example.com");
  });

  it("passes valid email through", () => {
    expect(sanitizeEmail("test@test.com")).toBe("test@test.com");
  });
});

describe("sanitizePhone", () => {
  it("strips characters that are not digits, spaces, +, -, (, )", () => {
    expect(sanitizePhone("+90 (555) 123-45-67")).toBe("+90 (555) 123-45-67");
    expect(sanitizePhone("abc+1def")).toBe("+1");
  });

  it("trims whitespace", () => {
    expect(sanitizePhone("  +1 234 567  ")).toBe("+1 234 567");
  });

  it("allows empty string", () => {
    expect(sanitizePhone("")).toBe("");
  });

  it("strips HTML from phone input", () => {
    expect(sanitizePhone("<script>1234</script>")).toBe("1234");
  });
});
