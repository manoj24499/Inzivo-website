import crypto from "crypto";

/**
 * Mirrors checkin-app's lib/billing/adapters/fake.ts signing function by
 * hand (same cross-repo-duplication convention as lib/pricing.ts) — must
 * use the exact same FAKE_WEBHOOK_SECRET value as that app's own .env, or
 * checkin-app's webhook route rejects the signature. Dev-only: this whole
 * path only ever gets exercised against the fake gateway, which itself
 * refuses to run in production.
 */
const FAKE_WEBHOOK_SECRET = process.env.FAKE_WEBHOOK_SECRET || "dev-only-insecure-fake-secret";

export function signFakePayload(payload: string): string {
  return crypto.createHmac("sha256", FAKE_WEBHOOK_SECRET).update(payload).digest("hex");
}
