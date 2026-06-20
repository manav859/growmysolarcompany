import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Section } from "@/components/ui/Section";
import { ArticleBody } from "@/components/ArticleBody";
import { BlogCard } from "@/components/BlogCard";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getPostBySlug, getPostSlugs, getRelatedPosts } from "@/lib/data";

export const revalidate = 60;

export async function generateStaticParams() {
  const slugs = await getPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = await getPostBySlug(params.slug);
  if (!post) return { title: "Article not found" };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      images: [post.image.src],
    },
  };
}

export default async function ArticlePage({ params }: { params: { slug: string } }) {
  const post = await getPostBySlug(params.slug);
  if (!post) notFound();
  const related = await getRelatedPosts(post.slug, post.category);

  return (
    <>
      {/* Article header */}
      <Section bg="light" watermark="rays" className="!pb-10">
        <div className="mx-auto max-w-3xl">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-small font-semibold uppercase tracking-[0.08em] text-primary-navy outline-none"
          >
            <Icon name="arrow-right" size={16} className="rotate-180" />
            All Articles
          </Link>
          <span className="mt-6 inline-flex w-fit rounded-pill bg-primary-navy/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-primary-navy">
            {post.category}
          </span>
          <h1 className="mt-4 text-3xl font-extrabold leading-[1.1] tracking-tight text-ink sm:text-h1">
            {post.title}
          </h1>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Image
              src={post.author.avatar.src}
              alt={post.author.name}
              width={44}
              height={44}
              className="h-11 w-11 rounded-full object-cover"
            />
            <div className="text-[14px]">
              <p className="font-semibold text-ink">{post.author.name}</p>
              <p className="text-ink-muted">{post.author.role}</p>
            </div>
            <span className="h-8 w-px bg-border-subtle" aria-hidden="true" />
            <div className="flex items-center gap-4 text-[14px] text-ink-muted">
              <span>{post.displayDate}</span>
              <span className="inline-flex items-center gap-1.5">
                <Icon name="clock" size={15} /> {post.readingTime}
              </span>
            </div>
          </div>
        </div>
      </Section>

      {/* Hero image */}
      <div className="bg-bg-light">
        <div className="container-site">
          <div className="relative mx-auto aspect-[16/9] max-w-4xl overflow-hidden rounded-card shadow-card">
            <Image
              src={post.image.src}
              alt={post.image.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 900px"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>

      {/* Body */}
      <Section bg="white">
        <div className="mx-auto max-w-3xl">
          <ArticleBody blocks={post.body} />

          {/* Author bio */}
          <div className="mt-12 flex flex-col gap-4 rounded-card bg-bg-light p-7 sm:flex-row sm:items-center">
            <Image
              src={post.author.avatar.src}
              alt={post.author.name}
              width={64}
              height={64}
              className="h-16 w-16 flex-none rounded-full object-cover"
            />
            <div>
              <p className="text-small font-semibold uppercase tracking-[0.12em] text-ink-muted">
                Written by
              </p>
              <p className="text-lg font-bold text-ink">{post.author.name}</p>
              <p className="mt-1 text-[15px] leading-relaxed text-ink-muted">{post.author.bio}</p>
            </div>
          </div>
        </div>
      </Section>

      {/* Related posts */}
      {related.length > 0 && (
        <Section bg="light" watermark="panels">
          <SectionHeading eyebrow="Keep Reading" title="Related Articles" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <BlogCard key={p.slug} post={p} />
            ))}
          </div>
        </Section>
      )}
    </>
  );
}
