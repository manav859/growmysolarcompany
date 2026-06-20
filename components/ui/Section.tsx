import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { SectionWatermark } from "./SectionWatermark";

type SectionBg = "white" | "light" | "muted" | "navy" | "gradient";

const bgClasses: Record<SectionBg, string> = {
  white: "bg-white text-ink",
  light: "bg-bg-light text-ink",
  muted: "bg-bg-muted text-ink",
  navy: "bg-navy-deep text-white",
  gradient: "bg-navy-band text-white",
};

const DARK: SectionBg[] = ["navy", "gradient"];

/**
 * Standard page section. Supports background variants, a faint watermark motif,
 * an amber sun-glow corner, and hairline dividers — used to build visual rhythm
 * and depth so no two adjacent sections feel identical.
 */
export function Section({
  children,
  bg = "white",
  watermark = false,
  glow = false,
  hairline = false,
  id,
  className,
  containerClassName,
  contained = true,
}: {
  children: ReactNode;
  bg?: SectionBg;
  watermark?: "rays" | "panels" | false;
  glow?: boolean;
  hairline?: boolean;
  id?: string;
  className?: string;
  containerClassName?: string;
  contained?: boolean;
}) {
  const isDark = DARK.includes(bg);
  return (
    <section
      id={id}
      className={cn(
        "relative overflow-hidden py-16 sm:py-20 lg:py-24",
        bgClasses[bg],
        id && "scroll-mt-24",
        hairline && (isDark ? "border-y border-white/10" : "border-y border-border-subtle"),
        className,
      )}
    >
      {watermark && <SectionWatermark variant={watermark} />}
      {glow && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-28 h-[520px] w-[520px] rounded-full"
          style={{
            background: isDark
              ? "radial-gradient(closest-side, rgba(245,166,35,0.38), rgba(245,166,35,0.10) 55%, rgba(245,166,35,0) 75%)"
              : "radial-gradient(closest-side, rgba(245,166,35,0.12), rgba(245,166,35,0.04) 55%, rgba(245,166,35,0) 75%)",
          }}
        />
      )}
      {isDark && <div className="bg-grain absolute inset-0 opacity-[0.07]" aria-hidden="true" />}
      {contained ? (
        <div className={cn("container-site relative", containerClassName)}>{children}</div>
      ) : (
        <div className="relative">{children}</div>
      )}
    </section>
  );
}
