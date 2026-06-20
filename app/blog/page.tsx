import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/ui/Section";
import { BlogListing } from "@/components/BlogListing";
import { Newsletter } from "@/components/Newsletter";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { getBlogIndexContent } from "@/lib/data";
import { blogMeta } from "@/content/blog";

export const revalidate = 60;

export const metadata: Metadata = {
  title: blogMeta.title,
  description: blogMeta.description,
};

export default async function BlogPage() {
  const { blogIndex, categories, posts, featured: featuredPost } = await getBlogIndexContent();
  const rest = posts.filter((p) => p.slug !== featuredPost.slug);
  return (
    <>
      <PageHero eyebrow={blogIndex.eyebrow} title={blogIndex.title} body={[blogIndex.intro]} />

      {/* Featured post */}
      <Section bg="white" glow>
        <AnimatedReveal>
          <article className="grid items-stretch gap-0 overflow-hidden rounded-card bg-white shadow-card lg:grid-cols-2">
            <Link href={`/blog/${featuredPost.slug}`} className="relative block aspect-[16/10] lg:aspect-auto">
              <Image
                src={featuredPost.image.src}
                alt={featuredPost.image.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 640px"
                className="object-cover"
                priority
              />
            </Link>
            <div className="flex flex-col justify-center gap-4 p-8 sm:p-10">
              <span className="inline-flex w-fit items-center gap-2 rounded-pill bg-solar-amber/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-primary-navy">
                Featured · {featuredPost.category}
              </span>
              <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-ink">
                <Link href={`/blog/${featuredPost.slug}`} className="outline-none hover:text-primary-navy">
                  {featuredPost.title}
                </Link>
              </h2>
              <p className="text-body leading-relaxed text-ink-muted">{featuredPost.excerpt}</p>
              <div className="flex items-center gap-4 text-[13px] text-ink-muted">
                <span>{featuredPost.displayDate}</span>
                <span className="inline-flex items-center gap-1.5">
                  <Icon name="clock" size={15} /> {featuredPost.readingTime}
                </span>
              </div>
              <div className="mt-2">
                <Button href={`/blog/${featuredPost.slug}`} variant="primary" icon="arrow-right">
                  Read Article
                </Button>
              </div>
            </div>
          </article>
        </AnimatedReveal>
      </Section>

      {/* Listing */}
      <Section bg="muted" watermark="rays" glow hairline>
        <BlogListing posts={rest} categories={categories} />
      </Section>

      {/* Newsletter */}
      <Section bg="light">
        <Newsletter />
      </Section>
    </>
  );
}
