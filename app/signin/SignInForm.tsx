"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Eye, EyeOff, ShieldCheck } from "lucide-react";
import Logo from "@/components/Logo";
import AttendanceBackdrop from "@/components/auth/AttendanceBackdrop";
import { APP_URL } from "@/lib/links";

/**
 * Authenticates directly against checkin-app's own NextAuth credentials
 * provider, cross-origin — the email/password fields render here, on the
 * marketing site, rather than handing off to a page on checkin-app's own
 * domain. Mirrors next-auth/react's own signIn() implementation by hand
 * (fetch csrf -> POST callback with X-Auth-Return-Redirect so the server
 * answers with JSON instead of a redirect), since that helper only ever
 * talks to same-origin API routes.
 *
 * Needs checkin-app's /api/auth/* routes to allow credentialed CORS for
 * this origin (see that app's lib/cors.ts) and its CSRF cookie to be
 * SameSite=None (see that app's lib/auth.config.ts) — without either, the
 * browser won't carry the CSRF cookie across on the second request and
 * this fails outright. Works today because both apps run on `localhost`
 * (different ports, same "site" for cookie purposes); once they're on
 * genuinely different production domains, re-verify this still works —
 * some browsers restrict cookies set through a cross-origin fetch more
 * aggressively than this dev setup exercises.
 */
export default function SignInForm({ callbackUrl }: { callbackUrl: string }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const csrfRes = await fetch(`${APP_URL}/api/auth/csrf`, { credentials: "include" });
      if (!csrfRes.ok) throw new Error("csrf");
      const { csrfToken } = (await csrfRes.json()) as { csrfToken?: string };
      if (!csrfToken) throw new Error("csrf");

      const res = await fetch(`${APP_URL}/api/auth/callback/admin-login`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          "X-Auth-Return-Redirect": "1",
        },
        body: new URLSearchParams({
          email,
          password,
          csrfToken,
          // Land on checkin-app's /auth/continue first (not straight on the dashboard):
          // it sets the per-tab sign-in marker that checkin-app's TabSecurity requires,
          // which this origin can't set itself.
          callbackUrl: `${APP_URL}/auth/continue?next=${encodeURIComponent(callbackUrl)}`,
        }),
      });
      const data = (await res.json().catch(() => null)) as { url?: string } | null;
      if (!data?.url) throw new Error("response");

      const redirectUrl = new URL(data.url);
      if (redirectUrl.searchParams.get("error")) {
        setLoading(false);
        setError("Invalid email or password.");
        return;
      }

      window.location.href = data.url;
    } catch {
      setLoading(false);
      setError("Could not reach the server. Check your connection and try again.");
    }
  }

  const inputClass =
    "w-full rounded-sm border border-hairline bg-surface-muted px-3 py-2.5 text-[15px] text-ink focus:outline-none focus:ring-2 focus:ring-brand/40 focus:border-brand transition-colors";

  return (
    <div className="relative isolate flex min-h-screen items-center justify-center overflow-hidden px-4 pb-16 pt-28">
      <AttendanceBackdrop />

      <div className="relative z-10 w-full max-w-[440px]">
        <div className="rounded-lg border border-hairline bg-surface/85 p-7 shadow-[0_30px_70px_-30px_rgba(26,21,18,0.35)] backdrop-blur-xl sm:p-9">
          <div className="flex items-center gap-3 text-ink">
            <Logo animate className="h-9 w-9" />
            <span className="text-xl font-bold tracking-[-0.03em]">Trawos</span>
          </div>

          <div className="mt-7 flex flex-col gap-1.5">
            <span className="eyebrow text-brand">Welcome back</span>
            <h1 className="text-[1.75rem] font-bold leading-tight tracking-[-0.03em] text-ink">
              Sign in to your <span className="text-brand">workspace</span>
            </h1>
            <p className="text-sm text-ink-2">Manage your team, attendance, and plan.</p>
          </div>

          <form onSubmit={handleSubmit} className="mt-7 flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="signin-email" className="text-xs text-ink-2">
                Email
              </label>
              <input
                id="signin-email"
                type="email"
                required
                autoFocus
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClass}
                placeholder="you@company.com"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <label htmlFor="signin-password" className="text-xs text-ink-2">
                  Password
                </label>
                <a href={`${APP_URL}/forgot-password`} className="text-xs font-semibold text-brand hover:underline">
                  Forgot password?
                </a>
              </div>
              <div className="relative">
                <input
                  id="signin-password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`${inputClass} pr-11`}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute inset-y-0 right-0 grid w-11 place-items-center text-ink-2 hover:text-ink"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {error && <p className="rounded-sm bg-bad-muted p-3 text-sm text-bad">{error}</p>}

            <button
              disabled={loading}
              className="mt-1 flex w-full items-center justify-between rounded-sm bg-ink px-4 py-3.5 text-sm font-semibold text-on-dark transition-colors hover:bg-panel disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Signing in…" : "Sign in"}
              <ArrowRight className="h-4 w-4" />
            </button>

            <p className="text-center text-xs text-ink-2">
              Don&apos;t have a workspace yet?{" "}
              <Link href="/signup" className="font-semibold text-brand hover:underline">
                Get started
              </Link>
            </p>
          </form>
        </div>

        <p className="mt-5 flex items-center justify-center gap-1.5 text-xs text-ink-2">
          <ShieldCheck className="h-3.5 w-3.5" /> Geofenced, photo-verified, server-enforced attendance
        </p>
      </div>
    </div>
  );
}
