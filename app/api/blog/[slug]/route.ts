import { type NextRequest } from "next/server";
import { db } from "@/lib/db";
import { ok, notFound, badRequest, serverError } from "@/lib/api-response";

export const revalidate = 60; // ISR: revalidate cached response every 60s

interface RouteContext {
  params: Promise<{ slug: string }>;
}

export async function GET(_request: NextRequest, context: RouteContext) {
  const { slug } = await context.params;

  // Basic slug validation — alphanumeric + hyphens only
  if (!slug || !/^[a-z0-9-]+$/.test(slug)) {
    return badRequest("Invalid slug format", "INVALID_SLUG");
  }

  try {
    const post = await db.blogPost.findFirst({
      where: { slug, published: true },
      select: {
        id: true,
        slug: true,
        title: true,
        excerpt: true,
        content: true,
        coverImage: true,
        coverColor: true,
        publishedAt: true,
        readingTime: true,
        author: true,
        authorInitials: true,
        authorRole: true,
        authorImage: true,
        tags: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!post) {
      return notFound("Blog post not found", "POST_NOT_FOUND");
    }

    return ok({ post }, "Blog post retrieved successfully");
  } catch (err) {
    console.error(`[GET /api/blog/${slug}]`, err);
    return serverError();
  }
}
