import { describe, it, expect, vi, beforeEach } from "vitest";
import { makeRequest, body } from "./_helpers";

// ─── Mocks ────────────────────────────────────────────────────────────────────

const { mockFindFirst } = vi.hoisted(() => ({ mockFindFirst: vi.fn() }));

vi.mock("next/server", () => ({
  NextResponse: {
    json: (b: unknown, init?: { status?: number }) => ({ status: init?.status ?? 200, _body: b }),
  },
}));

vi.mock("@/lib/db", () => ({ db: { blogPost: { findFirst: mockFindFirst } } }));

import { GET } from "@/app/api/blog/[slug]/route";

// ─── Fixtures ─────────────────────────────────────────────────────────────────

const samplePost = {
  id: "post-1",
  slug: "hello-world",
  title: "Hello World",
  excerpt: "An intro post",
  content: "Full content here.",
  coverImage: null,
  coverColor: "#fff",
  publishedAt: new Date("2024-01-15"),
  readingTime: 4,
  author: "Alice",
  authorInitials: "A",
  authorRole: "Editor",
  authorImage: null,
  tags: ["intro"],
  createdAt: new Date(),
  updatedAt: new Date(),
};

/** Build the RouteContext shape the handler expects */
function ctx(slug: string) {
  return { params: Promise.resolve({ slug }) };
}

beforeEach(() => {
  vi.clearAllMocks();
  mockFindFirst.mockResolvedValue(samplePost);
});

// ─── Tests ────────────────────────────────────────────────────────────────────

describe("GET /api/blog/[slug]", () => {
  describe("slug validation", () => {
    it("returns 400 for empty slug", async () => {
      const res = await GET(makeRequest(null), ctx(""));
      expect(res.status).toBe(400);
      expect(body(res).error.code).toBe("INVALID_SLUG");
    });

    it("returns 400 for slug with uppercase letters", async () => {
      const res = await GET(makeRequest(null), ctx("Hello-World"));
      expect(res.status).toBe(400);
      expect(body(res).error.code).toBe("INVALID_SLUG");
    });

    it("returns 400 for slug with spaces", async () => {
      const res = await GET(makeRequest(null), ctx("hello world"));
      expect(res.status).toBe(400);
    });

    it("returns 400 for slug with underscores", async () => {
      const res = await GET(makeRequest(null), ctx("hello_world"));
      expect(res.status).toBe(400);
    });

    it("accepts slug with lowercase letters, digits, and hyphens", async () => {
      const res = await GET(makeRequest(null), ctx("hello-world-123"));
      expect(res.status).toBe(200);
    });
  });

  describe("post found", () => {
    it("returns 200 with post data", async () => {
      const res = await GET(makeRequest(null), ctx("hello-world"));
      expect(res.status).toBe(200);
      expect(body(res).success).toBe(true);
      expect(body(res).data.post.slug).toBe("hello-world");
    });

    it("queries by slug and published=true", async () => {
      await GET(makeRequest(null), ctx("hello-world"));
      expect(mockFindFirst).toHaveBeenCalledWith(
        expect.objectContaining({
          where: { slug: "hello-world", published: true },
        })
      );
    });

    it("returns full post content in response", async () => {
      const res = await GET(makeRequest(null), ctx("hello-world"));
      expect(body(res).data.post.content).toBe("Full content here.");
    });
  });

  describe("post not found", () => {
    it("returns 404 when post does not exist", async () => {
      mockFindFirst.mockResolvedValue(null);
      const res = await GET(makeRequest(null), ctx("missing-post"));
      expect(res.status).toBe(404);
      expect(body(res).error.code).toBe("POST_NOT_FOUND");
    });
  });

  describe("database error", () => {
    it("returns 500 when findFirst throws", async () => {
      mockFindFirst.mockRejectedValue(new Error("Connection refused"));
      const res = await GET(makeRequest(null), ctx("hello-world"));
      expect(res.status).toBe(500);
      expect(body(res).error.code).toBe("INTERNAL_ERROR");
    });
  });
});
