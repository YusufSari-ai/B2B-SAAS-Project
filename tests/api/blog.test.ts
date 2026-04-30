import { describe, it, expect, vi, beforeEach } from "vitest";
import { body } from "./_helpers";

// ─── Mocks ────────────────────────────────────────────────────────────────────

const { mockFindMany } = vi.hoisted(() => ({ mockFindMany: vi.fn() }));

vi.mock("next/server", () => ({
  NextResponse: {
    json: (b: unknown, init?: { status?: number }) => ({ status: init?.status ?? 200, _body: b }),
  },
}));

vi.mock("@/lib/db", () => ({ db: { blogPost: { findMany: mockFindMany } } }));

import { GET } from "@/app/api/blog/route";

// ─── Fixtures ─────────────────────────────────────────────────────────────────

const samplePosts = [
  {
    id: "post-1",
    slug: "first-post",
    title: "First Post",
    excerpt: "Excerpt 1",
    coverImage: null,
    coverColor: "#fff",
    publishedAt: new Date("2024-01-01"),
    readingTime: 3,
    author: "Alice",
    authorInitials: "A",
    authorRole: "Editor",
    tags: ["news"],
  },
  {
    id: "post-2",
    slug: "second-post",
    title: "Second Post",
    excerpt: "Excerpt 2",
    coverImage: null,
    coverColor: "#000",
    publishedAt: new Date("2024-02-01"),
    readingTime: 5,
    author: "Bob",
    authorInitials: "B",
    authorRole: "Writer",
    tags: [],
  },
];

beforeEach(() => {
  vi.clearAllMocks();
  mockFindMany.mockResolvedValue(samplePosts);
});

// ─── Tests ────────────────────────────────────────────────────────────────────

describe("GET /api/blog", () => {
  describe("success", () => {
    it("returns 200", async () => {
      expect((await GET()).status).toBe(200);
    });

    it("returns success: true with posts array and total count", async () => {
      const b = body(await GET());
      expect(b.success).toBe(true);
      expect(Array.isArray(b.data.posts)).toBe(true);
      expect(b.data.total).toBe(2);
    });

    it("returns all posts from the database", async () => {
      const b = body(await GET());
      expect(b.data.posts).toHaveLength(2);
      expect(b.data.posts[0].slug).toBe("first-post");
    });

    it("queries only published posts ordered by publishedAt desc", async () => {
      await GET();
      expect(mockFindMany).toHaveBeenCalledWith(
        expect.objectContaining({
          where: { published: true },
          orderBy: { publishedAt: "desc" },
        })
      );
    });

    it("returns empty posts array when no posts exist", async () => {
      mockFindMany.mockResolvedValue([]);
      const b = body(await GET());
      expect(b.data.posts).toHaveLength(0);
      expect(b.data.total).toBe(0);
    });
  });

  describe("database error", () => {
    it("returns 500 when findMany throws", async () => {
      mockFindMany.mockRejectedValue(new Error("DB unavailable"));
      const res = await GET();
      expect(res.status).toBe(500);
      expect(body(res).error.code).toBe("INTERNAL_ERROR");
    });
  });
});
