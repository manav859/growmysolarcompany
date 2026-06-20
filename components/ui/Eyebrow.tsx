import { cn } from "@/lib/cn";

/** Eyebrow label with the recurring thin amber accent line above it. */
export function Eyebrow({
  children,
  align = "left",
  className,
}: {
  children: React.ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-3", align === "center" && "items-center text-center", className)}>
      <span className="accent-line" aria-hidden="true" />
      <span className="eyebrow">{children}</span>
    </div>
  );
}
