import { draftMode } from "next/headers";
import { redirect } from "next/navigation";

/** Exit draft preview and return to the given path (or home). */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const uri = searchParams.get("uri") || "/";
  draftMode().disable();
  redirect(uri.startsWith("/") ? uri : "/");
}
