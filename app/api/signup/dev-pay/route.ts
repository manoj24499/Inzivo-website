import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { signFakePayload } from "@/lib/devPaySign";
import { APP_URL } from "@/lib/links";

/**
 * Backs the "Simulate success/failure" buttons on app/signup/dev-pay — signs
 * a fake gateway event server-side (the signing secret must never reach the
 * browser) and forwards it to checkin-app's real webhook route, server to
 * server. Same signature-verification path a real gateway's webhook would
 * hit, and the exact same request checkin-app's own copy of this route
 * makes for a signed-in admin's plan change — see lib/billing/adapters/
 * fake.ts's comment on why there are two of these pages now.
 */
export async function POST(req: NextRequest) {
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json({ error: "Not available in production." }, { status: 404 });
  }

  const form = await req.formData();
  const ref = String(form.get("ref") ?? "");
  const checkoutId = String(form.get("checkoutId") ?? "");
  const amount = Number(form.get("amount"));
  const currency = String(form.get("currency") ?? "INR");
  const outcome = form.get("outcome") === "failed" ? "failed" : "succeeded";

  // Same-origin check as checkin-app's copy of this route — these hidden
  // fields are values this page itself set, but validated as if they
  // weren't, since it's still a redirect target coming from a form post.
  function sameOriginOrFallback(raw: FormDataEntryValue | null, fallbackPath: string): URL {
    const fallback = new URL(fallbackPath, req.nextUrl.origin);
    if (typeof raw !== "string") return fallback;
    try {
      const url = new URL(raw);
      return url.origin === req.nextUrl.origin ? url : fallback;
    } catch {
      return fallback;
    }
  }
  const successUrl = sameOriginOrFallback(form.get("successUrl"), "/signup/complete");
  const cancelUrl = sameOriginOrFallback(form.get("cancelUrl"), "/signup/complete");

  const payload = JSON.stringify({
    eventId: crypto.randomUUID(),
    type: outcome,
    providerCheckoutId: checkoutId,
    amountPaise: amount,
    currency,
  });
  const signature = signFakePayload(payload);

  await fetch(`${APP_URL}/api/billing/webhook`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-fake-signature": signature },
    body: payload,
  }).catch((err) => {
    console.error("[dev-pay] could not reach checkin-app's /api/billing/webhook:", err);
  });

  const redirectUrl = outcome === "failed" ? cancelUrl : successUrl;
  if (!redirectUrl.searchParams.has("ref")) redirectUrl.searchParams.set("ref", ref);
  return NextResponse.redirect(redirectUrl);
}
