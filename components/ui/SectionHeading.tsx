import { cn } from "@/lib/cn";

/** Consistent section header: amber accent line, eyebrow, title, optional intro. */
export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  onDark = false,
  className,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
  onDark?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      {eyebrow && (
        <div className={cn("flex flex-col gap-3", align === "center" && "items-center")}>
          <span className="accent-line" aria-hidden="true" />
          <span className="eyebrow">{eyebrow}</span>
        </div>
      )}
      <h2
        className={cn(
          "text-3xl font-extrabold leading-tight tracking-tight sm:text-h2",
          onDark ? "text-white" : "text-ink",
        )}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={cn(
            "max-w-2xl text-body leading-relaxed",
            align === "center" && "mx-auto",
            onDark ? "text-white/80" : "text-ink-muted",
          )}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
