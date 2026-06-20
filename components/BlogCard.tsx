import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "@/content/types";
import { cn } from "@/lib/cn";
import { Icon } from "./ui/Icon";

/** Blog card: thumbnail, category tag, title, excerpt, read-time, Read More. */
export function BlogCard({
  post,
  className,
}: {
  post: BlogPost;
  className?: string;
}) {
  return (
    <article
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-card bg-white shadow-card",
        "transition duration-200 hover:-translate-y-1.5 hover:shadow-card-hover",
        className,
      )}
    >
      <Link href={`/blog/${post.slug}`} className="relative block aspect-[16/10] overflow-hidden">
        <Image
          src={post.image.src}
          alt={post.image.alt}
          fill
          sizes="(max-width: 768px) 100vw, 380px"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-pill bg-white/95 px-3 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-primary-navy shadow-sm">
          {post.category}
        </span>
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <h3 className="text-xl font-bold leading-snug text-ink">
          <Link href={`/blog/${post.slug}`} className="outline-none hover:text-primary-navy focus-visible:text-primary-navy">
            {post.title}
          </Link>
        </h3>
        <p className="flex-1 text-[15px] leading-relaxed text-ink-muted">{post.excerpt}</p>
        <div className="mt-2 flex items-center justify-between border-t border-border-subtle pt-4">
          <span className="inline-flex items-center gap-1.5 text-[13px] text-ink-muted">
            <Icon name="clock" size={15} />
            {post.readingTime}
          </span>
          <Link
            href={`/blog/${post.slug}`}
            className="inline-flex items-center gap-1.5 text-small font-semibold uppercase tracking-[0.08em] text-primary-navy outline-none"
          >
            Read More
            <Icon name="arrow-right" size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  );
}
