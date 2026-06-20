import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { NextResponse } from "next/server";

/**
 * Draft preview entry point.
 * WordPress "Preview" links should point here:
 *   /api/preview?secret=WP_PREVIEW_SECRET&uri=/blog/my-post
 *
 * Enables Next draftMode (so loaders fetch drafts with asPreview/no-store) and
 * redirects to the target path.
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const secret = searchParams.get("secret");
  const uri = searchParams.get("uri") || "/";

  if (!process.env.WP_PREVIEW_SECRET || secret !== process.env.WP_PREVIEW_SECRET) {
    return NextResponse.json({ message: "Invalid preview token." }, { status: 401 });
  }

  // Only allow same-site relative redirects.
  const target = uri.startsWith("/") ? uri : "/";
  draftMode().enable();
  redirect(target);
}
