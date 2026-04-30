import { db } from "@/lib/db";
import { ok, serverError } from "@/lib/api-response";

export const revalidate = 60; // ISR: revalidate cached response every 60s

export async function GET() {
  try {
    const posts = await db.blogPost.findMany({
      where: { published: true },
      orderBy: { publishedAt: "desc" },
      select: {
        id: true,
        slug: true,
        title: true,
        excerpt: true,
        coverImage: true,
        coverColor: true,
        publishedAt: true,
        readingTime: true,
        author: true,
        authorInitials: true,
        authorRole: true,
        tags: true,
      },
    });

    return ok(
      { posts, total: posts.length },
      "Blog posts retrieved successfully"
    );
  } catch (err) {
    console.error("[GET /api/blog]", err);
    return serverError();
  }
}
