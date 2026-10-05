"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Clock, KeyRound, LifeBuoy, LogIn, Mail, MailOpen, RotateCcw, X } from "lucide-react";
import Logo from "@/components/Logo";
import { APP_URL } from "@/lib/links";
import ResendForm from "./ResendForm";

type UiStatus = "pending" | "provisioned" | "failed" | "needs_attention";
type View = "pending" | "awaiting" | "success" | "failed" | "attention" | "stalled" | "missing";

const POLL_INTERVAL_MS = 2500;
const MAX_POLLS = 120;
// Once the workspace exists we keep watching for the activation click, which
// can take a while (inbox, spam folder) — 30 minutes of polling, then the
// page simply stops and a refresh picks it back up.
const MAX_ACTIVATION_POLLS = 720;

const CONFETTI = [
  { left: "6%", dx: "30px", rot: "620deg", dur: "3.4s", delay: "0s", color: "bg-brand" },
  { left: "14%", dx: "-24px", rot: "-480deg", dur: "3s", delay: "0.2s", color: "bg-ok" },
  { left: "22%", dx: "40px", rot: "540deg", dur: "3.6s", delay: "0.05s", color: "bg-[#f7b27a]" },
  { left: "30%", dx: "-34px", rot: "700deg", dur: "3.1s", delay: "0.35s", color: "bg-ink" },
  { left: "38%", dx: "22px", rot: "-560deg", dur: "3.5s", delay: "0.15s", color: "bg-brand" },
  { left: "46%", dx: "-18px", rot: "480deg", dur: "3.2s", delay: "0.4s", color: "bg-[#f7b27a]" },
  { left: "54%", dx: "36px", rot: "640deg", dur: "3.7s", delay: "0.1s", color: "bg-ok" },
  { left: "62%", dx: "-30px", rot: "-520deg", dur: "3s", delay: "0.3s", color: "bg-brand" },
  { left: "70%", dx: "26px", rot: "580deg", dur: "3.4s", delay: "0.22s", color: "bg-ink" },
  { left: "78%", dx: "-40px", rot: "-640deg", dur: "3.3s", delay: "0.08s", color: "bg-[#f7b27a]" },
  { left: "86%", dx: "20px", rot: "500deg", dur: "3.6s", delay: "0.28s", color: "bg-ok" },
  { left: "94%", dx: "-26px", rot: "-600deg", dur: "3.1s", delay: "0.18s", color: "bg-brand" },
];

const TONE: Record<View, { glow: string; accent: string }> = {
  pending: { glow: "from-brand/30 via-[#f7b27a]/25 to-transparent", accent: "text-brand" },
  awaiting: { glow: "from-brand/30 via-[#f7b27a]/25 to-transparent", accent: "text-brand" },
  success: { glow: "from-ok/30 via-brand/20 to-transparent", accent: "text-ok" },
  failed: { glow: "from-bad/25 via-[#f7b27a]/20 to-transparent", accent: "text-bad" },
  attention: { glow: "from-warn/30 via-[#f7b27a]/25 to-transparent", accent: "text-warn" },
  stalled: { glow: "from-warn/25 via-brand/15 to-transparent", accent: "text-warn" },
  missing: { glow: "from-ink-3/20 via-transparent to-transparent", accent: "text-ink-2" },
};

/**
 * Cross-origin counterpart of checkin-app's own app/signup/complete/
 * CompleteClient — polls checkin-app's public, unauthenticated-by-design
 * /api/signup/status (see lib/cors.ts) instead of a same-origin route.
 * This is the last page of the journey that isn't checkin-app itself: once
 * provisioned, the org's credentials arrive by email and the only reason
 * left to visit checkin-app is to actually log in with them.
 */
export default function CompleteClient({
  checkoutRef,
  initiallyCancelled,
}: {
  checkoutRef: string | null;
  initiallyCancelled: boolean;
}) {
  const [status, setStatus] = useState<UiStatus | null>(initiallyCancelled ? "failed" : null);
  const [emailMasked, setEmailMasked] = useState<string | null>(null);
  const [activated, setActivated] = useState(false);
  const [gaveUp, setGaveUp] = useState(false);
  const pollCount = useRef(0);
  // The interval callback is created once, so it reads the latest outcome
  // through refs rather than state.
  const statusRef = useRef<UiStatus | null>(status);
  const activatedRef = useRef(false);

  useEffect(() => {
    if (!checkoutRef) return;
    let cancelled = false;

    async function poll() {
      try {
        const res = await fetch(`${APP_URL}/api/signup/status?ref=${encodeURIComponent(checkoutRef!)}`);
        const data = await res.json().catch(() => null);
        if (cancelled || !data?.status) return;
        statusRef.current = data.status;
        activatedRef.current = data.activated === true;
        setStatus(data.status);
        setActivated(data.activated === true);
        setEmailMasked(data.emailMasked ?? null);
      } catch {
        // A transient network hiccup just gets picked up on the next tick.
      }
    }

    poll();
    const interval = setInterval(() => {
      // Nothing left to wait for once the account is activated, or when the
      // outcome is a human follow-up rather than something that will change.
      if (activatedRef.current || statusRef.current === "needs_attention") {
        clearInterval(interval);
        return;
      }
      pollCount.current += 1;
      const limit = statusRef.current === "provisioned" ? MAX_ACTIVATION_POLLS : MAX_POLLS;
      if (pollCount.current >= limit) {
        clearInterval(interval);
        setGaveUp(true);
        return;
      }
      poll();
    }, POLL_INTERVAL_MS);

    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, [checkoutRef]);

  let view: View;
  let title: string;
  let body: string;
  if (!checkoutRef) {
    view = "missing";
    title = "Missing reference";
    body = "This link is incomplete. Start a new signup below.";
  } else if (status === "provisioned" && activated) {
    view = "success";
    title = "Your account is activated";
    body = "Your password is set and your workspace is ready. Sign in to start adding your team.";
  } else if (status === "provisioned") {
    view = "awaiting";
    title = "Check your inbox";
    body = emailMasked
      ? `We've sent an activation link to ${emailMasked}. Click "Activate my account" and set your password. This page will update as soon as you do.`
      : "We've sent an activation link to the email you signed up with. This page will update as soon as you activate.";
  } else if (status === "needs_attention") {
    view = "attention";
    title = "We've received your payment";
    body = "Our team will contact you within one business day to finish setting up your workspace.";
  } else if (status === "failed") {
    view = "failed";
    title = "Payment didn't go through";
    body = "Nothing was charged. You can try again whenever you're ready.";
  } else if (gaveUp) {
    view = "stalled";
    title = "Still processing";
    body = "This is taking longer than usual. Check back in a few minutes, or contact support with your reference.";
  } else {
    view = "pending";
    title = "Processing your payment…";
    body = "This page will update automatically once it's confirmed.";
  }

  const tone = TONE[view];

  return (
    <div className="relative isolate flex min-h-screen items-center justify-center overflow-hidden px-4 pb-16 pt-28">
      {/* Backdrop: a slowly rotating aurora tinted by the current status */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div
          className={`done-aurora absolute left-1/2 top-[42%] h-[60rem] w-[60rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[conic-gradient(var(--tw-gradient-stops))] opacity-70 blur-[80px] transition-colors duration-700 ${tone.glow}`}
          style={{ ["--tw-gradient-position" as string]: "from 0deg" }}
        />
        {view === "success" &&
          CONFETTI.map((c, i) => (
            <span
              key={i}
              className={`done-confetti absolute top-0 h-2.5 w-1.5 rounded-[2px] ${c.color}`}
              style={
                {
                  left: c.left,
                  "--dx": c.dx,
                  "--rot": c.rot,
                  "--dur": c.dur,
                  "--delay": c.delay,
                } as React.CSSProperties
              }
            />
          ))}
      </div>

      <div className="w-full max-w-[480px]">
        <div className="rounded-lg border border-hairline bg-surface/90 p-7 text-center shadow-[0_30px_70px_-30px_rgba(26,21,18,0.35)] backdrop-blur-xl sm:p-9">
          {/* Status emblem */}
          <div className="mx-auto mb-6 grid h-24 w-24 place-items-center">
            {view === "pending" && (
              <div className="relative grid h-24 w-24 place-items-center">
                <span className="done-ring-a absolute inset-0 rounded-full border-2 border-transparent border-t-brand border-r-brand/40" />
                <span className="done-ring-b absolute inset-3 rounded-full border-2 border-transparent border-b-brand/70 border-l-brand/25" />
                <Logo className="h-9 w-9 text-ink" />
              </div>
            )}
            {view === "awaiting" && (
              <div className="relative grid h-24 w-24 place-items-center">
                <span className="done-ring-a absolute inset-0 rounded-full border-2 border-transparent border-t-brand border-r-brand/40" />
                <span className="grid h-16 w-16 place-items-center rounded-full bg-brand-muted text-brand">
                  <Mail className="h-8 w-8" strokeWidth={2} />
                </span>
              </div>
            )}
            {view === "success" && (
              <div className="done-pop relative grid h-24 w-24 place-items-center rounded-full bg-ok text-white shadow-[0_14px_34px_-10px_rgba(46,111,82,0.7)]">
                <svg viewBox="0 0 24 24" className="h-11 w-11" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <path className="done-check" d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
              </div>
            )}
            {view === "failed" && (
              <div className="done-shake grid h-24 w-24 place-items-center rounded-full bg-bad-muted text-bad ring-8 ring-bad/10">
                <X className="h-11 w-11" strokeWidth={3} />
              </div>
            )}
            {(view === "attention" || view === "stalled") && (
              <div className="done-pop grid h-24 w-24 place-items-center rounded-full bg-warn-muted text-warn ring-8 ring-warn/10">
                <Clock className="h-11 w-11" strokeWidth={2.5} />
              </div>
            )}
            {view === "missing" && (
              <div className="grid h-24 w-24 place-items-center rounded-full bg-surface-muted text-ink-2">
                <LifeBuoy className="h-10 w-10" />
              </div>
            )}
          </div>

          <h1 className="text-[1.75rem] font-bold leading-tight tracking-[-0.03em] text-ink">{title}</h1>
          <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-ink-2">{body}</p>

          {/* Pending: what is happening right now */}
          {view === "pending" && (
            <ul className="mx-auto mt-6 flex max-w-xs flex-col gap-3 text-left text-sm">
              {["Confirming your payment", "Creating your workspace", "Preparing your activation email"].map((t, i) => (
                <li key={t} className="flex items-center gap-3">
                  <span
                    className={`grid h-6 w-6 shrink-0 place-items-center rounded-full ${
                      i === 0 ? "bg-brand text-white" : "border border-hairline-strong text-ink-3"
                    }`}
                  >
                    {i === 0 ? <span className="h-2 w-2 animate-ping rounded-full bg-white" /> : <span className="text-[0.6875rem] font-bold">{i + 1}</span>}
                  </span>
                  <span className={i === 0 ? "font-semibold text-ink" : "text-ink-3"}>{t}</span>
                </li>
              ))}
            </ul>
          )}

          {/* Awaiting: the workspace exists, the admin hasn't set a password yet */}
          {view === "awaiting" && (
            <>
              {emailMasked && (
                <div className="done-bob mx-auto mt-5 inline-flex items-center gap-2 rounded-full border border-hairline bg-surface-muted px-4 py-2 text-sm font-semibold text-ink">
                  <Mail className="h-4 w-4 text-brand" /> {emailMasked}
                </div>
              )}
              <ol className="mt-6 grid grid-cols-3 gap-2 text-center">
                {[
                  { icon: MailOpen, label: "Open the email" },
                  { icon: KeyRound, label: "Set your password" },
                  { icon: LogIn, label: "Sign in" },
                ].map(({ icon: Icon, label }, i) => (
                  <li key={label} className="flex flex-col items-center gap-2 rounded-md bg-surface-muted p-3">
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-muted text-brand">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="text-[0.75rem] font-semibold leading-tight text-ink">
                      <span className="mr-1 text-ink-3">{i + 1}.</span>
                      {label}
                    </span>
                  </li>
                ))}
              </ol>
              <p className="mt-5 inline-flex items-center gap-2 text-xs text-ink-2">
                <span className="h-2 w-2 animate-ping rounded-full bg-brand" /> Waiting for you to activate your account…
              </p>
              <div className="mt-5 text-left">
                <ResendForm />
              </div>
            </>
          )}

          {/* Success: activation finished */}
          {view === "success" && (
            <div className="mt-6 text-left">
              <a
                href={`${APP_URL}/signin`}
                className="flex items-center justify-between rounded-sm bg-ink px-4 py-3.5 text-sm font-semibold text-on-dark transition-colors hover:bg-panel"
              >
                Go to sign in
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          )}

          {view === "failed" && (
            <a
              href="/signup?restore=1"
              className="mt-6 inline-flex items-center gap-2 rounded-sm bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
            >
              <RotateCcw className="h-4 w-4" /> Try again
            </a>
          )}

          {view === "missing" && (
            <Link
              href="/signup"
              className="mt-6 inline-flex items-center gap-2 rounded-sm bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
            >
              Start a new signup <ArrowRight className="h-4 w-4" />
            </Link>
          )}

          {(view === "attention" || view === "stalled") && (
            <p className="mt-5 inline-flex items-center gap-1.5 text-xs text-ink-2">
              <Check className="h-3.5 w-3.5 text-ok" /> Your payment reference is saved below.
            </p>
          )}

          {view === "pending" && (
            <div className="mt-7 h-1.5 w-full overflow-hidden rounded-full bg-surface-muted">
              <div className="h-full w-1/3 animate-pulse rounded-full bg-brand" />
            </div>
          )}

          {checkoutRef && (
            <p className="mt-6 break-all border-t border-hairline pt-4 text-xs text-ink-3">
              Reference: <span className="font-mono text-ink-2">{checkoutRef}</span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
