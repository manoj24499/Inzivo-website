"use client";

import { useState } from "react";
import { APP_URL } from "@/lib/links";

/** Cross-origin counterpart of checkin-app's own app/activate/ResendForm —
 * deliberately doesn't reflect whether the email actually matched anything,
 * since /api/activate/resend always responds { ok: true } regardless. */
export default function ResendForm() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    await fetch(`${APP_URL}/api/activate/resend`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    }).catch(() => {});
    setLoading(false);
    setSent(true);
  }

  if (sent) {
    return (
      <p className="text-sm text-ink-2">
        If that email has a pending activation, we&apos;ve sent a new link.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2">
      <label className="text-xs text-ink-2">Resend the activation link</label>
      <div className="flex gap-2">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@company.com"
          className="flex-1 rounded-sm border border-hairline bg-surface-muted px-3 py-2 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-brand/40 focus:border-brand transition-colors"
        />
        <button
          disabled={loading}
          className="rounded-sm border border-brand text-brand-dark px-3 py-2 text-sm font-semibold hover:bg-brand-muted transition-colors disabled:opacity-50"
        >
          {loading ? "Sending…" : "Resend"}
        </button>
      </div>
    </form>
  );
}
