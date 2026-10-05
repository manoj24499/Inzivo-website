/**
 * checkin-app's own URL — now reached directly by the browser only when
 * this site's own /signin form finishes signing someone in (a normal
 * top-level navigation to their now-authenticated dashboard). Everything
 * else — sign-in itself, plan choice, registration, payment — happens on
 * this site's own pages, calling that app's API cross-origin in the
 * background (see lib/cors.ts in that app for the other half of this
 * split). Defaults to the real production deployment; set
 * NEXT_PUBLIC_APP_URL (see .env.example) to point at a local checkin-app
 * dev server instead — without it, testing this site locally would still
 * hand off to production, which doesn't have whatever's only been built
 * and tested locally so far.
 */
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? "https://qubespace-checkin-out.vercel.app";

/** The existing free, no-payment self-serve flow — still lives on
 * checkin-app itself (unlike the paid signup journey), unchanged. */
export function trialUrl(): string {
  return `${APP_URL}/register`;
}
