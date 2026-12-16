import { NextResponse } from "next/server";

/**
 * Demo-request endpoint.
 *
 * It validates the payload and returns 200 so the form on the site is
 * genuinely functional out of the box — but it does not yet deliver the lead
 * anywhere. Pick one of these before going live:
 *
 *   • Email     — Resend / SendGrid / SES from here, to your sales inbox.
 *   • CRM       — POST to HubSpot / Zoho / Pipedrive with an API key from env.
 *   • Sheet     — append a row via a Google Apps Script webhook.
 *   • Database  — reuse the Prisma client from the checkin-app repo.
 *
 * Whatever you choose, keep the validation below and read credentials from
 * process.env — never inline them in this file.
 */

type Payload = {
  name?: string;
  email?: string;
  company?: string;
  size?: string;
  notes?: string;
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request: Request) {
  let body: Payload;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Malformed request" }, { status: 400 });
  }

  const name = body.name?.trim() ?? "";
  const email = body.email?.trim().toLowerCase() ?? "";
  const company = body.company?.trim() ?? "";

  if (name.length < 2) {
    return NextResponse.json(
      { error: "Please enter your full name." },
      { status: 422 },
    );
  }
  if (!EMAIL.test(email)) {
    return NextResponse.json(
      { error: "That email address doesn't look right." },
      { status: 422 },
    );
  }
  if (company.length < 2) {
    return NextResponse.json(
      { error: "Please enter your company name." },
      { status: 422 },
    );
  }
  if ((body.notes?.length ?? 0) > 2000) {
    return NextResponse.json({ error: "Message too long." }, { status: 422 });
  }

  // Visible in your server logs / hosting dashboard until a destination is wired up.
  console.info("[trawos] demo request", {
    name,
    email,
    company,
    size: body.size ?? "unspecified",
    notes: body.notes?.slice(0, 200) ?? "",
    at: new Date().toISOString(),
  });

  return NextResponse.json({ ok: true });
}
