/**
 * Shaped transition between two sections (diagonal or gentle curve) instead of a
 * flat straight cut. `from` is the section above, `to` is the section below.
 */

type DividerColor = "white" | "light" | "muted" | "navy" | "gradient";

const hex: Record<DividerColor, string> = {
  white: "#FFFFFF",
  light: "#F7F9FC",
  muted: "#E8EDF3",
  navy: "#0F2F52",
  gradient: "#143A63",
};

export function SectionDivider({
  from,
  to,
  variant = "diagonal",
  flip = false,
}: {
  from: DividerColor;
  to: DividerColor;
  variant?: "diagonal" | "curve";
  flip?: boolean;
}) {
  const path =
    variant === "curve"
      ? "M0 90 L0 46 Q720 -8 1440 46 L1440 90 Z"
      : flip
        ? "M0 90 L0 18 L1440 90 Z"
        : "M0 90 L1440 18 L1440 90 Z";

  return (
    <div
      aria-hidden="true"
      className="relative h-[56px] w-full overflow-hidden sm:h-[88px]"
      style={{ backgroundColor: hex[from] }}
    >
      <svg
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        <path d={path} fill={hex[to]} />
      </svg>
    </div>
  );
}
