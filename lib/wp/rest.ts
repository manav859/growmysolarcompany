/**
 * WP REST API client for the headless WordPress backend.
 *
 * Base URL is the WordPress REST root, e.g. https://cms.example.com/wp-json
 * (NEXT_PUBLIC_WORDPRESS_API_URL). If unset, USE_SEED is true and the data layer
 * serves local seed data — so the app runs before WordPress is reachable.
 *
 * Uses native fetch so it participates in Next.js caching / ISR.
 */

export const WP_REST_URL = (process.env.NEXT_PUBLIC_WORDPRESS_API_URL?.trim() || "").replace(/\/+$/, "");
export const USE_SEED = WP_REST_URL === "";

const AUTH_TOKEN = process.env.WP_AUTH_TOKEN?.trim() || "";

export class WpError extends Error {
  constructor(message: string, readonly detail?: unknown) {
    super(message);
    this.name = "WpError";
  }
}

export interface RestGetOptions {
  /** Query params appended to the path. Arrays are joined with commas. */
  params?: Record<string, string | number | boolean | undefined | null>;
  /** ISR window in seconds. Ignored when preview is true (always fresh). */
  revalidate?: number;
  /** Draft preview mode — disables caching and sends the auth token. */
  preview?: boolean;
}

function buildUrl(path: string, params?: RestGetOptions["params"]): string {
  const url = new URL(WP_REST_URL + (path.startsWith("/") ? path : `/${path}`));
  if (params) {
    for (const [k, v] of Object.entries(params)) {
      if (v !== undefined && v !== null && v !== "") url.searchParams.set(k, String(v));
    }
  }
  return url.toString();
}

/** GET a REST resource. Throws WpError on non-2xx. */
export async function restGet<T>(path: string, opts: RestGetOptions = {}): Promise<T> {
  if (USE_SEED) {
    throw new WpError("WordPress REST URL is not configured (seed mode).");
  }
  const { params, revalidate = 60, preview = false } = opts;

  const headers: Record<string, string> = { Accept: "application/json" };
  // Draft preview reads protected content via a WordPress Application Password
  // (Basic auth). WP_AUTH_TOKEN is base64("wp_username:application password").
  if (preview && AUTH_TOKEN) headers.Authorization = `Basic ${AUTH_TOKEN}`;

  const res = await fetch(buildUrl(path, params), {
    headers,
    ...(preview ? { cache: "no-store" as const } : { next: { revalidate } }),
  });

  if (!res.ok) {
    throw new WpError(`WP REST request failed: ${res.status} ${res.statusText} (${path})`);
  }
  return (await res.json()) as T;
}

/** Reads Next draftMode() safely (returns false outside a request scope). */
export async function isPreview(): Promise<boolean> {
  try {
    const { draftMode } = await import("next/headers");
    return draftMode().isEnabled;
  } catch {
    return false;
  }
}
