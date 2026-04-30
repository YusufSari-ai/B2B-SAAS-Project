import type { Metadata } from "next";
import Link from "next/link";
import { Clock } from "lucide-react";
import { PageWrapper } from "@/components/shared/PageWrapper";
import { Container, Section } from "@/components/ui/container";
import { Heading, Text, SectionLabel, Badge } from "@/components/ui/typography";
import { NewsletterForm } from "@/components/sections/NewsletterForm";
import { BLOG_POSTS, formatDate } from "@/lib/blog-data";
import { APP_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Blog — Scheduling Tips, Business Growth & Industry Insights",
  description:
    "Practical advice for salon owners, spa directors, clinic managers, and freelancers. Learn how to grow your service business with smarter scheduling.",
  alternates: { canonical: `${APP_URL}/blog` },
  openGraph: { url: `${APP_URL}/blog` },
};

const ALL_TAGS = Array.from(new Set(BLOG_POSTS.flatMap((p) => p.tags)));

const FEATURED_POST = BLOG_POSTS[0];
const REST_POSTS = BLOG_POSTS.slice(1);

export default function BlogPage() {
  return (
    <PageWrapper>
      {/* Hero */}
      <Section spacing="md" className="bg-[var(--color-surface-alt)]" aria-labelledby="blog-hero-heading">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <SectionLabel className="mb-3">The RandevuOnline Blog</SectionLabel>
            <Heading as="h1" id="blog-hero-heading" size="3xl" serif>
              Insights to grow your service business
            </Heading>
            <Text muted size="lg" className="mt-5">
              Practical advice on scheduling, client retention, pricing, and running a
              profitable service business — from people who work with 12,000+ businesses every day.
            </Text>
          </div>
        </Container>
      </Section>

      {/* Category filter pills */}
      <div className="border-b border-[var(--color-border)] bg-white">
        <Container className="py-4">
          <div className="flex flex-wrap items-center gap-2" role="list" aria-label="Filter by category">
            <span className="rounded-full bg-[var(--color-primary-600)] px-4 py-1.5 text-xs font-semibold text-white cursor-default">
              All posts
            </span>
            {ALL_TAGS.slice(0, 8).map((tag) => (
              <span
                key={tag}
                role="listitem"
                className="rounded-full border border-[var(--color-border)] bg-white px-4 py-1.5 text-xs font-medium text-[var(--color-fg-muted)] cursor-default hover:border-[var(--color-primary-300)] hover:text-[var(--color-primary-600)] transition-colors"
              >
                {tag}
              </span>
            ))}
          </div>
        </Container>
      </div>

      <Section spacing="lg" aria-label="Blog posts">
        <Container>
          {/* Featured post */}
          <div className="mb-14">
            <p className="mb-5 text-xs font-bold uppercase tracking-wider text-[var(--color-fg-subtle)]">
              Featured post
            </p>
            <Link
              href={`/blog/${FEATURED_POST.slug}`}
              className="group grid grid-cols-1 gap-6 rounded-2xl border border-[var(--color-border)] bg-white shadow-[var(--shadow-md)] overflow-hidden hover:shadow-[var(--shadow-xl)] transition-all duration-200 md:grid-cols-[2fr_1fr] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary-500)]"
              aria-label={`Read: ${FEATURED_POST.title}`}
            >
              {/* Cover visual */}
              <div className="relative overflow-hidden min-h-[220px] md:min-h-0">
                <div
                  className="absolute inset-0 transition-transform duration-500 group-hover:scale-105"
                  style={{ background: FEATURED_POST.coverColor }}
                  aria-hidden="true"
                />
                <div className="absolute inset-0 flex items-end p-6">
                  <div className="flex flex-wrap gap-2">
                    {FEATURED_POST.tags.map((tag) => (
                      <Badge key={tag} variant="dark">{tag}</Badge>
                    ))}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="flex flex-col justify-between p-6 md:p-8">
                <div>
                  <h2 className="font-serif text-2xl font-bold tracking-tight text-[var(--color-fg)] group-hover:text-[var(--color-primary-600)] transition-colors leading-snug md:text-3xl">
                    {FEATURED_POST.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--color-fg-muted)]">
                    {FEATURED_POST.excerpt}
                  </p>
                </div>
                <div className="mt-5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-primary-100)] text-xs font-bold text-[var(--color-primary-700)]">
                      {FEATURED_POST.authorInitials}
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[var(--color-fg)]">{FEATURED_POST.author}</p>
                      <p className="text-xs text-[var(--color-fg-subtle)]">{formatDate(FEATURED_POST.publishedAt)}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-[var(--color-fg-subtle)]">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {FEATURED_POST.readingTime} min read
                  </div>
                </div>
              </div>
            </Link>
          </div>

          {/* Post grid */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {REST_POSTS.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col rounded-2xl border border-[var(--color-border)] bg-white shadow-[var(--shadow-sm)] overflow-hidden hover:shadow-[var(--shadow-lg)] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary-500)]"
                aria-label={`Read: ${post.title}`}
              >
                {/* Cover */}
                <div className="relative h-36 overflow-hidden">
                  <div
                    className="absolute inset-0 transition-transform duration-500 group-hover:scale-105"
                    style={{ background: post.coverColor }}
                    aria-hidden="true"
                  />
                  <div className="absolute bottom-3 left-3 flex flex-wrap gap-1.5">
                    {post.tags.slice(0, 2).map((tag) => (
                      <Badge key={tag} variant="dark" className="text-xs">{tag}</Badge>
                    ))}
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-col flex-1 p-5">
                  <h2 className="font-serif text-base font-bold leading-snug text-[var(--color-fg)] group-hover:text-[var(--color-primary-600)] transition-colors line-clamp-2">
                    {post.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-fg-muted)] line-clamp-3 flex-1">
                    {post.excerpt}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-[var(--color-border)] pt-3">
                    <div className="flex items-center gap-2">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--color-primary-100)] text-xs font-bold text-[var(--color-primary-700)]">
                        {post.authorInitials}
                      </div>
                      <span className="text-xs text-[var(--color-fg-muted)]">{post.author}</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-[var(--color-fg-subtle)]">
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      {post.readingTime}m
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      {/* Newsletter CTA */}
      <Section spacing="md" className="bg-[var(--color-surface-alt)]" aria-label="Newsletter signup">
        <Container size="md">
          <div className="rounded-3xl border-2 border-[var(--color-primary-200)] bg-white px-8 py-12 text-center shadow-[var(--shadow-md)]">
            <Badge variant="primary" className="mb-5">Stay in the loop</Badge>
            <Heading as="h2" size="lg" serif>
              Get new articles in your inbox
            </Heading>
            <Text muted className="mt-3 max-w-sm mx-auto">
              One email per week. Practical tips for service businesses. No spam — ever.
            </Text>
            <NewsletterForm
              placeholder="your@email.com"
              buttonLabel="Subscribe"
              layout="inline"
              className="mx-auto mt-6 max-w-md"
            />
          </div>
        </Container>
      </Section>
    </PageWrapper>
  );
}
