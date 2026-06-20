/**
 * Faint background watermark motif (sun rays or panel lines), very low opacity.
 * Decorative only — aria-hidden, pointer-events-none.
 */
export function SectionWatermark({
  variant = "rays",
  className = "",
}: {
  variant?: "rays" | "panels";
  className?: string;
}) {
  if (variant === "panels") {
    return (
      <svg
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 h-full w-full text-primary-navy ${className}`}
        preserveAspectRatio="xMidYMid slice"
        viewBox="0 0 1440 600"
      >
        <g opacity="0.04" stroke="currentColor" strokeWidth="1.5">
          {Array.from({ length: 9 }).map((_, i) => (
            <line key={`v${i}`} x1={160 * i} y1="0" x2={160 * i} y2="600" />
          ))}
          {Array.from({ length: 5 }).map((_, i) => (
            <line key={`h${i}`} x1="0" y1={120 * i} x2="1440" y2={120 * i} />
          ))}
        </g>
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none absolute right-[-120px] top-[-120px] h-[520px] w-[520px] text-solar-amber ${className}`}
      viewBox="0 0 200 200"
    >
      <g opacity="0.06" stroke="currentColor" strokeWidth="1.4">
        {Array.from({ length: 24 }).map((_, i) => {
          const a = (i / 24) * Math.PI * 2;
          return (
            <line
              key={i}
              x1={100 + Math.cos(a) * 30}
              y1={100 + Math.sin(a) * 30}
              x2={100 + Math.cos(a) * 96}
              y2={100 + Math.sin(a) * 96}
            />
          );
        })}
        <circle cx="100" cy="100" r="26" fill="none" />
      </g>
    </svg>
  );
}
