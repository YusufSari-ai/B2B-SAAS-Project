import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock, Calendar } from "lucide-react";
import { PageWrapper } from "@/components/shared/PageWrapper";
import { Container, Section } from "@/components/ui/container";
import { Heading, Text, Badge } from "@/components/ui/typography";
import { Button } from "@/components/ui/button";
import { getBlogPost, getRelatedPosts, formatDate, BLOG_POSTS } from "@/lib/blog-data";
import { APP_URL } from "@/lib/constants";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return { title: "Post Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
    authors: [{ name: post.author }],
    alternates: { canonical: `${APP_URL}/blog/${post.slug}` },
    openGraph: {
      url: `${APP_URL}/blog/${post.slug}`,
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.publishedAt,
      authors: [post.author],
      tags: [...post.tags],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
    },
  };
}

/** Render markdown-like content to simple HTML structure */
function ArticleContent({ content }: { content: string }) {
  const lines = content.split("\n");
  const elements: React.ReactNode[] = [];
  let key = 0;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!line.trim()) { key++; continue; }

    if (line.startsWith("## ")) {
      elements.push(<h2 key={key++} className="font-serif text-2xl font-bold tracking-tight text-[var(--color-fg)] mt-10 mb-4">{line.slice(3)}</h2>);
    } else if (line.startsWith("### ")) {
      elements.push(<h3 key={key++} className="font-serif text-xl font-bold tracking-tight text-[var(--color-fg)] mt-8 mb-3">{line.slice(4)}</h3>);
    } else if (line.startsWith("**") && line.endsWith("**") && !line.slice(2).includes("**")) {
      elements.push(<p key={key++} className="font-semibold text-[var(--color-fg)] mt-4 mb-2">{line.slice(2, -2)}</p>);
    } else if (line.startsWith("- ")) {
      // Collect consecutive list items
      const items: string[] = [line.slice(2)];
      while (i + 1 < lines.length && lines[i + 1].startsWith("- ")) {
        i++;
        items.push(lines[i].slice(2));
      }
      elements.push(
        <ul key={key++} className="my-4 flex flex-col gap-2 pl-4" role="list">
          {items.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2 text-[var(--color-fg-muted)] text-base leading-relaxed">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-primary-500)]" aria-hidden="true" />
              <span dangerouslySetInnerHTML={{ __html: item.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-[var(--color-fg)]">$1</strong>') }} />
            </li>
          ))}
        </ul>
      );
    } else if (line.startsWith("---")) {
      elements.push(<hr key={key++} className="my-8 border-[var(--color-border)]" />);
    } else {
      elements.push(
        <p
          key={key++}
          className="text-base leading-[1.85] text-[var(--color-fg-muted)] mb-4"
          dangerouslySetInnerHTML={{
            __html: line
              .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-[var(--color-fg)]">$1</strong>')
              .replace(/__(.*?)__/g, '<em>$1</em>'),
          }}
        />
      );
    }
  }

  return <div className="mt-8">{elements}</div>;
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const related = getRelatedPosts(slug, 3);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    author: {
      "@type": "Person",
      name: post.author,
      jobTitle: post.authorRole,
    },
    publisher: {
      "@type": "Organization",
      name: "RandevuOnline",
      url: APP_URL,
    },
    url: `${APP_URL}/blog/${post.slug}`,
    keywords: post.tags.join(", "),
  };

  return (
    <PageWrapper>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      {/* Article header */}
      <section
        className="relative overflow-hidden pt-12 pb-0"
        aria-label="Article header"
      >
        {/* Gradient cover */}
        <div
          className="absolute inset-0 opacity-10"
          aria-hidden="true"
          style={{ background: post.coverColor }}
        />
        <Container size="md" className="relative z-10">
          {/* Back link */}
          <Link
            href="/blog"
            className="mb-6 inline-flex items-center gap-2 text-sm text-[var(--color-fg-muted)] hover:text-[var(--color-fg)] transition-colors focus-visible:outline-none focus-visible:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Blog
          </Link>

          {/* Tags */}
          <div className="mb-4 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <Badge key={tag} variant="primary">{tag}</Badge>
            ))}
          </div>

          {/* Title */}
          <Heading as="h1" size="2xl" serif className="text-balance">
            {post.title}
          </Heading>

          {/* Excerpt */}
          <Text size="lg" muted className="mt-4 max-w-2xl">
            {post.excerpt}
          </Text>

          {/* Author + meta */}
          <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-[var(--color-border)] pt-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-primary-100)] text-sm font-bold text-[var(--color-primary-700)]">
                {post.authorInitials}
              </div>
              <div>
                <p className="text-sm font-semibold text-[var(--color-fg)]">{post.author}</p>
                <p className="text-xs text-[var(--color-fg-subtle)]">{post.authorRole}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-sm text-[var(--color-fg-subtle)]">
              <span className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                {formatDate(post.publishedAt)}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {post.readingTime} min read
              </span>
            </div>
          </div>
        </Container>
      </section>

      {/* Cover visual */}
      <div
        className="h-56 w-full md:h-72"
        style={{ background: post.coverColor }}
        aria-hidden="true"
        role="presentation"
      />

      {/* Article body */}
      <Section spacing="md">
        <div className="mx-auto max-w-[680px] px-4 sm:px-6">
          <article aria-label="Article content">
            <ArticleContent content={post.content} />
          </article>

          {/* CTA inside article */}
          <div className="mt-12 rounded-2xl border-2 border-[var(--color-primary-200)] bg-[var(--color-primary-50)] p-7 text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-[var(--color-primary-600)] mb-2">
              Ready to put this into practice?
            </p>
            <p className="text-lg font-bold text-[var(--color-fg)] font-serif">
              See how RandevuOnline can help your business
            </p>
            <p className="mt-2 text-sm text-[var(--color-fg-muted)]">
              14-day free trial. Setup in 30 minutes. No credit card required.
            </p>
            <Button variant="primary" size="lg" className="mt-5" asChild>
              <Link href="/demo">
                Get a free demo
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </Section>

      {/* Related posts */}
      {related.length > 0 && (
        <Section spacing="md" className="bg-[var(--color-surface-alt)]" aria-labelledby="related-heading">
          <Container>
            <h2 id="related-heading" className="mb-8 text-xl font-bold text-[var(--color-fg)] font-serif">
              Keep reading
            </h2>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/blog/${rel.slug}`}
                  className="group flex flex-col rounded-2xl border border-[var(--color-border)] bg-white shadow-[var(--shadow-sm)] overflow-hidden hover:shadow-[var(--shadow-lg)] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary-500)]"
                  aria-label={`Read: ${rel.title}`}
                >
                  <div
                    className="h-28 transition-transform duration-500 group-hover:scale-105"
                    style={{ background: rel.coverColor }}
                    aria-hidden="true"
                  />
                  <div className="flex flex-col flex-1 p-5">
                    <h3 className="font-serif text-sm font-bold leading-snug text-[var(--color-fg)] group-hover:text-[var(--color-primary-600)] transition-colors line-clamp-2">
                      {rel.title}
                    </h3>
                    <p className="mt-2 text-xs text-[var(--color-fg-muted)] line-clamp-2 flex-1">
                      {rel.excerpt}
                    </p>
                    <div className="mt-3 flex items-center gap-1 text-xs text-[var(--color-fg-subtle)]">
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      {rel.readingTime} min
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </Section>
      )}
    </PageWrapper>
  );
}
