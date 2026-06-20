import { cn } from "@/lib/cn";

/** Continuous horizontal marquee of trust points. Pure CSS animation; pauses on
 *  hover and stops entirely under prefers-reduced-motion. */
export function TrustMarquee({
  items,
  onDark = false,
}: {
  items: string[];
  onDark?: boolean;
}) {
  const track = [...items, ...items];
  return (
    <div className={cn("marquee-mask group relative overflow-hidden py-5", onDark ? "bg-transparent" : "bg-white")}>
      <ul
        className="flex w-max animate-marquee items-center gap-10 group-hover:[animation-play-state:paused] motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:justify-center"
        aria-label="What sets us apart"
      >
        {track.map((item, i) => (
          <li
            key={i}
            aria-hidden={i >= items.length}
            className={cn(
              "flex items-center gap-10 whitespace-nowrap font-display text-[15px] font-semibold",
              onDark ? "text-white/80" : "text-ink-muted",
            )}
          >
            {item}
            <span className="h-1.5 w-1.5 flex-none rounded-full bg-solar-amber" aria-hidden="true" />
          </li>
        ))}
      </ul>
    </div>
  );
}
