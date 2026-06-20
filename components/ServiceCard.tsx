import Link from "next/link";
import type { Service } from "@/content/types";
import { cn } from "@/lib/cn";
import { Icon } from "./ui/Icon";

/** Home services-grid card. Links to the matching anchor on /services. */
export function ServiceCard({
  service,
  accent = "amber",
}: {
  service: Pick<Service, "slug" | "name" | "shortDescription" | "icon">;
  accent?: "amber" | "green";
}) {
  return (
    <Link
      href={`/services#${service.slug}`}
      className={cn(
        "group flex h-full flex-col gap-4 rounded-card bg-white p-7 shadow-card outline-none",
        "transition duration-200 will-change-transform hover:-translate-y-1.5 hover:shadow-card-hover",
        "focus-visible:-translate-y-1.5",
      )}
    >
      <span
        className={cn(
          "flex h-14 w-14 items-center justify-center rounded-full",
          accent === "amber" ? "bg-solar-amber/15 text-solar-amber" : "bg-growth-green/15 text-growth-green",
        )}
      >
        <Icon name={service.icon} size={26} />
      </span>
      <h3 className="text-xl font-bold leading-snug text-ink">{service.name}</h3>
      <p className="flex-1 text-[15px] leading-relaxed text-ink-muted">{service.shortDescription}</p>
      <span className="mt-1 inline-flex items-center gap-1.5 text-small font-semibold uppercase tracking-[0.08em] text-primary-navy">
        Learn more
        <Icon
          name="arrow-right"
          size={16}
          className="transition-transform duration-200 group-hover:translate-x-1"
        />
      </span>
    </Link>
  );
}
