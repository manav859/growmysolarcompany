/**
 * Overlay CMS values onto seed defaults. Any null/undefined (or empty string /
 * empty array) coming from the CMS keeps the seed default — so partially-filled
 * WordPress content never produces blank sections.
 */

type Plain = Record<string, unknown>;

function isPlainObject(v: unknown): v is Plain {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function isEmpty(v: unknown): boolean {
  if (v === null || v === undefined) return true;
  if (typeof v === "string") return v.trim() === "";
  if (Array.isArray(v)) return v.length === 0;
  return false;
}

export function mergeDefaults<T>(seed: T, incoming: unknown): T {
  if (isEmpty(incoming)) return seed;

  if (isPlainObject(seed) && isPlainObject(incoming)) {
    const out: Plain = { ...seed };
    for (const key of Object.keys(seed)) {
      out[key] = mergeDefaults((seed as Plain)[key], incoming[key]);
    }
    return out as T;
  }

  // arrays & scalars: take incoming when it has content, else seed
  return incoming as T;
}
