import type { ArticleBlock } from "@/content/types";
import { Button } from "./ui/Button";
import { Icon } from "./ui/Icon";

/** Renders an article's structured body blocks with styled typography. */
export function ArticleBody({ blocks }: { blocks: ArticleBlock[] }) {
  return (
    <div className="space-y-6">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "heading":
            return block.level === 2 ? (
              <h2 key={i} className="pt-2 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                {block.text}
              </h2>
            ) : (
              <h3 key={i} className="pt-2 text-xl font-bold text-ink">
                {block.text}
              </h3>
            );
          case "paragraph":
            return (
              <p key={i} className="text-lg leading-relaxed text-ink-muted">
                {block.text}
              </p>
            );
          case "quote":
            return (
              <blockquote
                key={i}
                className="rounded-r-card border-l-4 border-solar-amber bg-bg-light py-5 pl-6 pr-5 text-lg font-medium italic text-ink"
              >
                “{block.text}”
                {block.cite && <cite className="mt-2 block text-small not-italic text-ink-muted">— {block.cite}</cite>}
              </blockquote>
            );
          case "list":
            return (
              <ul key={i} className="space-y-3">
                {block.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-lg text-ink-muted">
                    <span className="mt-1 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-growth-green/15 text-growth-green">
                      <Icon name="check" size={14} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            );
          case "cta":
            return (
              <div key={i} className="my-8 rounded-card bg-navy-deep p-7 text-white sm:p-8">
                {block.text && <p className="text-lg font-medium">{block.text}</p>}
                <div className="mt-5">
                  <Button href={block.href} variant="primary" icon="arrow-right">
                    {block.label}
                  </Button>
                </div>
              </div>
            );
          case "html":
            // Rich content authored in WordPress. Styled to match the design system.
            return (
              <div
                key={i}
                className="space-y-6 text-lg leading-relaxed text-ink-muted [&_a]:font-semibold [&_a]:text-primary-navy [&_a]:underline [&_blockquote]:rounded-r-card [&_blockquote]:border-l-4 [&_blockquote]:border-solar-amber [&_blockquote]:bg-bg-light [&_blockquote]:py-4 [&_blockquote]:pl-6 [&_blockquote]:pr-5 [&_blockquote]:font-medium [&_blockquote]:italic [&_blockquote]:text-ink [&_h2]:pt-2 [&_h2]:text-2xl [&_h2]:font-extrabold [&_h2]:tracking-tight [&_h2]:text-ink sm:[&_h2]:text-3xl [&_h3]:pt-2 [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-ink [&_img]:rounded-card [&_li]:ml-1 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-6 [&_strong]:text-ink [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6"
                dangerouslySetInnerHTML={{ __html: block.html }}
              />
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
