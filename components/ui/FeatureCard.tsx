import type { FeatureBlock } from "@/content/types";
import { cn } from "@/lib/cn";
import { Icon, type IconKey } from "./Icon";

/** Card with a tinted circular icon backplate and layered soft shadow. */
export function FeatureCard({
  feature,
  accent = "amber",
}: {
  feature: FeatureBlock;
  accent?: "amber" | "green";
}) {
  return (
    <article className="flex h-full flex-col gap-4 rounded-card bg-white p-7 shadow-card">
      {feature.icon && (
        <span
          className={cn(
            "flex h-14 w-14 items-center justify-center rounded-full",
            accent === "amber" ? "bg-solar-amber/15 text-solar-amber" : "bg-growth-green/15 text-growth-green",
          )}
        >
          <Icon name={feature.icon as IconKey} size={26} />
        </span>
      )}
      <h3 className="text-xl font-bold leading-snug text-ink">{feature.title}</h3>
      <p className="text-body leading-relaxed text-ink-muted">{feature.body}</p>
    </article>
  );
}
