/**
 * Tilted solar-panel grid drawn in faux-perspective as a single SVG path.
 * Decorative; the seams between cells let the dawn glow shine through.
 */

type Pt = [number, number];

const BL: Pt = [30, 560];
const BR: Pt = [560, 468];
const TL: Pt = [250, 150];
const TR: Pt = [760, 72];
const COLS = 4;
const ROWS = 5;
const INSET = 0.06;

function lerp(a: Pt, b: Pt, t: number): Pt {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
}
function at(u: number, v: number): Pt {
  const bottom = lerp(BL, BR, u);
  const top = lerp(TL, TR, u);
  return lerp(bottom, top, v);
}

function buildPath(): string {
  let d = "";
  for (let r = 0; r < ROWS; r++) {
    const v0 = Math.pow(r / ROWS, 1.25);
    const v1 = Math.pow((r + 1) / ROWS, 1.25);
    for (let c = 0; c < COLS; c++) {
      const u0 = c / COLS;
      const u1 = (c + 1) / COLS;
      const corners = [at(u0, v0), at(u1, v0), at(u1, v1), at(u0, v1)];
      const cx = corners.reduce((s, p) => s + p[0], 0) / 4;
      const cy = corners.reduce((s, p) => s + p[1], 0) / 4;
      const q = corners.map<Pt>((p) => [p[0] + (cx - p[0]) * INSET, p[1] + (cy - p[1]) * INSET]);
      d += `M${q[0][0].toFixed(1)} ${q[0][1].toFixed(1)} L${q[1][0].toFixed(1)} ${q[1][1].toFixed(1)} L${q[2][0].toFixed(1)} ${q[2][1].toFixed(1)} L${q[3][0].toFixed(1)} ${q[3][1].toFixed(1)} Z `;
    }
  }
  return d;
}

const PATH = buildPath();

export function PanelGrid({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 760 620"
      className={className}
      fill="none"
    >
      <defs>
        <linearGradient id="panelFill" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#0A1F38" />
          <stop offset="0.7" stopColor="#16467E" />
          <stop offset="1" stopColor="#2E73B8" />
        </linearGradient>
      </defs>
      <path d={PATH} fill="url(#panelFill)" stroke="#F5A623" strokeOpacity="0.36" strokeWidth="1" />
    </svg>
  );
}
