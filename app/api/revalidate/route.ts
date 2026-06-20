import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

/**
 * On-demand revalidation, triggered by a WordPress save_post hook (see DEPLOY.md).
 *
 *   POST /api/revalidate?secret=WP_PREVIEW_SECRET
 *   body (optional): { "paths": ["/", "/blog/my-post"], "path": "/about", "tag": "posts" }
 *
 * `secret` may also be sent in the body. `path`/`paths`/`tag` may also be passed
 * as query params. With no targets, the common marketing routes are revalidated.
 * Reuses the existing WP_PREVIEW_SECRET env var (no new secret).
 */
const DEFAULT_PATHS = ["/", "/about", "/services", "/blog"];

export async function POST(request: Request) {
  const { searchParams } = new URL(request.url);

  let body: { secret?: string; path?: string; paths?: string[]; tag?: string } = {};
  try {
    body = (await request.json()) as typeof body;
  } catch {
    // no/invalid body — fall through to query params
  }

  const secret = searchParams.get("secret") ?? body.secret;
  if (!process.env.WP_PREVIEW_SECRET || secret !== process.env.WP_PREVIEW_SECRET) {
    return NextResponse.json({ revalidated: false, message: "Invalid token." }, { status: 401 });
  }

  // Collect target paths from query (?path=, repeatable) + body (path/paths).
  const paths = [
    ...searchParams.getAll("path"),
    ...(body.path ? [body.path] : []),
    ...(Array.isArray(body.paths) ? body.paths : []),
  ].filter((p) => typeof p === "string" && p.startsWith("/"));

  const tag = searchParams.get("tag") ?? body.tag;

  const targets = paths.length || tag ? paths : DEFAULT_PATHS;
  for (const path of targets) revalidatePath(path);
  if (tag) revalidateTag(tag);

  return NextResponse.json({ revalidated: true, paths: targets, tag: tag ?? null, now: Date.now() });
}
