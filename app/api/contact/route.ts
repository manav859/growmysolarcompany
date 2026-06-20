import { NextResponse } from "next/server";

/**
 * Contact form endpoint. Validates server-side and logs the submission.
 *
 * TODO: integrate with email / CRM (e.g. send via Resend/SendGrid, or push to
 * HubSpot/a WordPress endpoint). Intentionally NOT part of the WP REST integration.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+\d][\d\s()-]{6,}$/;

interface ContactPayload {
  fullName?: string;
  company?: string;
  email?: string;
  phone?: string;
  market?: string;
  businessType?: string;
  budget?: string;
  message?: string;
  freeAuditRequested?: boolean;
}

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  const errors: Record<string, string> = {};
  if (!body.fullName?.trim()) errors.fullName = "Full Name is required.";
  if (!body.company?.trim()) errors.company = "Company Name is required.";
  if (!body.email?.trim()) errors.email = "Email Address is required.";
  else if (!EMAIL_RE.test(body.email.trim())) errors.email = "Please enter a valid email address.";
  if (!body.phone?.trim()) errors.phone = "Phone Number is required.";
  else if (!PHONE_RE.test(body.phone.trim())) errors.phone = "Please enter a valid phone number.";
  if (!body.message?.trim()) errors.message = "Please tell us how we can help.";

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  // TODO: replace this log with email/CRM delivery.
  console.log("[contact] new submission:", {
    ...body,
    receivedAt: new Date().toISOString(),
  });

  return NextResponse.json({ ok: true });
}
