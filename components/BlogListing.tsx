"use client";

import { useMemo, useState } from "react";
import type { BlogPost, BlogCategory } from "@/content/types";
import { BlogCard } from "./BlogCard";
import { Icon } from "./ui/Icon";
import { cn } from "@/lib/cn";

const PAGE_SIZE = 6;

/** Category-filterable, paginated blog grid (client-side filtering). */
export function BlogListing({
  posts,
  categories,
}: {
  posts: BlogPost[];
  categories: (BlogCategory | "All")[];
}) {
  const [category, setCategory] = useState<BlogCategory | "All">("All");
  const [page, setPage] = useState(1);

  const filtered = useMemo(
    () => (category === "All" ? posts : posts.filter((p) => p.category === category)),
    [posts, category],
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, totalPages);
  const visible = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  function selectCategory(c: BlogCategory | "All") {
    setCategory(c);
    setPage(1);
  }

  return (
    <div>
      {/* Filter chips */}
      <div className="flex flex-wrap gap-2.5" role="group" aria-label="Filter articles by category">
        {categories.map((c) => {
          const active = c === category;
          return (
            <button
              key={c}
              type="button"
              aria-pressed={active}
              onClick={() => selectCategory(c)}
              className={cn(
                "rounded-pill px-4 py-2 text-small font-semibold tracking-normal outline-none transition-colors",
                active
                  ? "bg-primary-navy text-white"
                  : "bg-white text-ink-muted ring-1 ring-border-subtle hover:text-primary-navy",
              )}
            >
              {c}
            </button>
          );
        })}
      </div>

      {/* Grid */}
      {visible.length > 0 ? (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      ) : (
        <p className="mt-10 text-body text-ink-muted">No articles in this category yet.</p>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <nav className="mt-12 flex items-center justify-center gap-2" aria-label="Pagination">
          <button
            type="button"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={current === 1}
            aria-label="Previous page"
            className="flex h-10 w-10 items-center justify-center rounded-card ring-1 ring-border-subtle text-ink outline-none disabled:opacity-40"
          >
            <Icon name="arrow-right" size={18} className="rotate-180" />
          </button>
          {Array.from({ length: totalPages }).map((_, i) => {
            const n = i + 1;
            return (
              <button
                key={n}
                type="button"
                onClick={() => setPage(n)}
                aria-current={n === current ? "page" : undefined}
                className={cn(
                  "h-10 w-10 rounded-card text-small font-semibold outline-none",
                  n === current ? "bg-primary-navy text-white" : "text-ink ring-1 ring-border-subtle hover:text-primary-navy",
                )}
              >
                {n}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={current === totalPages}
            aria-label="Next page"
            className="flex h-10 w-10 items-center justify-center rounded-card ring-1 ring-border-subtle text-ink outline-none disabled:opacity-40"
          >
            <Icon name="arrow-right" size={18} />
          </button>
        </nav>
      )}
    </div>
  );
}
