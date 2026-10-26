"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, CheckCircle2, XCircle, Loader2, Minus, Plus, ShieldCheck, Sparkles, X } from "lucide-react";
import { ANNUAL_SAVING_PCT, PLANS, CURRENCY, MAX_SELF_SERVE_SEATS } from "@/lib/pricing";
import { suggestOrgSlug } from "@/lib/orgSlug";
import { APP_URL } from "@/lib/links";

const PAID_PLANS = PLANS.filter((p) => p.monthly !== null && p.annual !== null);
// Matches checkin-app's lib/billing/quote.ts exactly — see that file's own
// comment on why this is integer-percent math, not `* 0.18`. This is a
// display-only preview; checkin-app recomputes the real charge server-side
// from its own PAID_PLANS and never trusts this figure.
const GST_RATE_PERCENT = 18;

const COLLAPSED_FEATURES = 5;

type BillingCycle = "monthly" | "annual";

type QuotePreview = {
  pricePerSeatPaise: number;
  subtotalPaise: number;
  taxPaise: number;
  amountPaise: number;
};
type QuoteError = { error: string };

function computeQuotePreview(planId: string, cycle: BillingCycle, seats: number): QuotePreview | QuoteError {
  const plan = PAID_PLANS.find((p) => p.id === planId);
  if (!plan) return { error: "Unknown plan." };
  if (!Number.isInteger(seats) || seats < (plan.minSeats ?? 1)) {
    return { error: `This plan requires at least ${plan.minSeats} seats.` };
  }
  if (seats > MAX_SELF_SERVE_SEATS) {
    return { error: "For this many seats, talk to sales." };
  }
  const pricePerSeatPaise = (cycle === "annual" ? plan.annual! : plan.monthly!) * 100;
  const months = cycle === "annual" ? 12 : 1;
  const subtotalPaise = pricePerSeatPaise * seats * months;
  const taxPaise = Math.round((subtotalPaise * GST_RATE_PERCENT) / 100);
  return { pricePerSeatPaise, subtotalPaise, taxPaise, amountPaise: subtotalPaise + taxPaise };
}

function isQuoteError(q: QuotePreview | QuoteError): q is QuoteError {
  return "error" in q;
}

function formatPaise(paise: number): string {
  return `${CURRENCY}${(paise / 100).toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;
}

type SlugStatus = "idle" | "checking" | "available" | "taken" | "invalid" | "error";

type StoredSignupForm = {
  plan: string;
  cycle: BillingCycle;
  seats: number;
  organizationName: string;
  slug: string;
  adminName: string;
  adminEmail: string;
};

export default function SignupForm({
  initialPlan,
  initialCycle,
  initialSeats,
  restore,
}: {
  initialPlan: string;
  initialCycle: BillingCycle;
  initialSeats: number;
  restore: boolean;
}) {
  const [plan, setPlan] = useState(initialPlan);
  const [cycle, setCycle] = useState<BillingCycle>(initialCycle);
  const [seats, setSeats] = useState(initialSeats);
  const [organizationName, setOrganizationName] = useState("");
  const [slug, setSlug] = useState("");
  const [slugTouched, setSlugTouched] = useState(false);
  const [slugStatus, setSlugStatus] = useState<SlugStatus>("idle");
  const [adminName, setAdminName] = useState("");
  const [adminEmail, setAdminEmail] = useState("");
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const slugCheckToken = useRef(0);
  // Small screens show only the first few features per plan card until expanded.
  const [expanded, setExpanded] = useState<string[]>([]);

  // Only runs when arriving via the complete page's "Try again" button —
  // same restore-from-sessionStorage convention as checkin-app's own
  // (now-unused) signup form had.
  useEffect(() => {
    if (!restore) return;
    const timer = setTimeout(() => {
      try {
        const raw = sessionStorage.getItem("signup_form");
        if (!raw) return;
        const stored = JSON.parse(raw) as StoredSignupForm;
        setPlan(stored.plan);
        setCycle(stored.cycle);
        setSeats(stored.seats);
        setOrganizationName(stored.organizationName);
        setSlug(stored.slug);
        setSlugTouched(true);
        setAdminName(stored.adminName);
        setAdminEmail(stored.adminEmail);
      } catch {
        // Corrupt/missing storage just falls back to the query-param defaults.
      }
    }, 0);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleOrganizationNameChange(value: string) {
    setOrganizationName(value);
    if (!slugTouched) setSlug(suggestOrgSlug(value));
  }

  // Debounced cross-origin availability check against checkin-app.
  useEffect(() => {
    const token = ++slugCheckToken.current;
    const timer = setTimeout(
      async () => {
        if (!slug) {
          setSlugStatus("idle");
          return;
        }
        setSlugStatus("checking");
        try {
          const res = await fetch(`${APP_URL}/api/register/check-slug?slug=${encodeURIComponent(slug)}`);
          const data = await res.json();
          if (slugCheckToken.current !== token) return;
          if (!data.available) {
            setSlugStatus(data.reason === "invalid" ? "invalid" : "taken");
          } else {
            setSlugStatus("available");
          }
        } catch {
          // The check-in app didn't answer properly (not running, wrong address, blocked). Say so: otherwise the
          // button below just stays disabled with no explanation.
          if (slugCheckToken.current === token) setSlugStatus("error");
        }
      },
      slug ? 400 : 0,
    );
    return () => clearTimeout(timer);
  }, [slug]);

  const quote = computeQuotePreview(plan, cycle, seats);
  const quoteError = isQuoteError(quote) ? quote : null;
  const quoteOk = isQuoteError(quote) ? null : quote;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const payload = { plan, cycle, seats, organizationName, slug, adminName, adminEmail, acceptTerms: true };
    let res: Response;
    try {
      res = await fetch(`${APP_URL}/api/signup/checkout`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch {
      setLoading(false);
      setError("Could not reach the server. Check your connection and try again.");
      return;
    }
    const data = await res.json().catch(() => ({ error: "Unexpected server response." }));

    if (!res.ok) {
      setLoading(false);
      setError(data.error ?? "Something went wrong.");
      return;
    }

    try {
      sessionStorage.setItem("signup_form", JSON.stringify(payload));
    } catch {
      // Losing the restore convenience isn't worth failing the submission.
    }

    const handoff = data.handoff as { kind: string; url?: string };
    if (handoff.kind === "redirect" && handoff.url) {
      window.location.href = handoff.url;
      return;
    }
    setLoading(false);
    setError("This payment method isn't available yet. Please try again shortly.");
  }

  const ready =
    organizationName.trim().length > 0 &&
    slugStatus === "available" &&
    adminName.trim().length > 0 &&
    adminEmail.trim().length > 0 &&
    acceptTerms &&
    Boolean(quoteOk);

  const slugHint =
    slugStatus === "checking" ? (
      <span className="inline-flex items-center gap-1 text-ink-2">
        <Loader2 className="w-3.5 h-3.5 animate-spin" /> Checking availability…
      </span>
    ) : slugStatus === "available" ? (
      <span className="inline-flex items-center gap-1 text-ok">
        <CheckCircle2 className="w-3.5 h-3.5" /> Available
      </span>
    ) : slugStatus === "taken" ? (
      <span className="inline-flex items-center gap-1 text-bad">
        <XCircle className="w-3.5 h-3.5" /> Already taken
      </span>
    ) : slugStatus === "invalid" ? (
      <span className="inline-flex items-center gap-1 text-bad">
        <XCircle className="w-3.5 h-3.5" /> Lowercase letters, numbers, and hyphens only
      </span>
    ) : slugStatus === "error" ? (
      <span className="inline-flex items-center gap-1 text-bad">
        <XCircle className="w-3.5 h-3.5" /> Couldn&apos;t check this code. Please check your connection and try again.
      </span>
    ) : null;

  function choosePlan(id: string, minSeats: number | null) {
    setPlan(id);
    setSeats((n) => Math.max(n, minSeats ?? 1));
  }

  const selectedPlan = PAID_PLANS.find((p) => p.id === plan) ?? PAID_PLANS[0];

  const inputClass =
    "w-full rounded-sm border border-hairline bg-surface-muted px-3 py-2.5 text-[15px] text-ink focus:outline-none focus:ring-2 focus:ring-brand/40 focus:border-brand transition-colors";

  return (
    <div className="relative overflow-hidden">
      {/* Soft brand glow behind the hero */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[26rem] bg-[radial-gradient(60%_80%_at_50%_0%,var(--color-brand-muted),transparent)]"
      />

      <div className="shell relative pb-16 pt-28 sm:pb-20 sm:pt-36">
        {/* ── Hero ─────────────────────────────────────────────── */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow inline-flex items-center gap-1.5 rounded-full border border-brand/30 bg-brand-muted px-3 py-1 text-brand-dark">
            <Sparkles className="h-3.5 w-3.5" /> Get started
          </span>
          <h1 className="mt-4 text-h1 font-bold tracking-[-0.03em] text-ink">
            Attendance that <span className="text-brand">proves itself</span>.
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-[1.0625rem] leading-relaxed text-ink-2">
            Pick a plan, tell us about your team, and your workspace is live in minutes. Photo-verified, geofenced
            check-in from the phones your people already carry.
          </p>
          <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[0.8125rem] font-medium text-ink">
            {["No setup fee", "No hardware to buy", "Free app on iOS & Android", "Upgrade any time"].map((t) => (
              <li key={t} className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-ok" /> {t}
              </li>
            ))}
          </ul>
        </div>

        {/* ── Step 1: plan, billing, seats ─────────────────────── */}
        <div className="mt-14">
          <div className="flex flex-col items-center gap-5">
            <div className="flex items-center gap-2.5">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ink text-xs font-bold text-on-dark">1</span>
              <h2 className="text-lg font-bold tracking-tight text-ink">Choose your plan</h2>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <div role="group" aria-label="Billing period" className="inline-flex items-center gap-1 rounded-full border border-hairline bg-surface p-1">
                <button
                  type="button"
                  onClick={() => setCycle("monthly")}
                  aria-pressed={cycle === "monthly"}
                  className={`rounded-full px-5 py-2 text-[0.8125rem] font-semibold transition-colors ${
                    cycle === "monthly" ? "bg-ink text-on-dark" : "text-ink-2 hover:text-ink"
                  }`}
                >
                  Monthly
                </button>
                <button
                  type="button"
                  onClick={() => setCycle("annual")}
                  aria-pressed={cycle === "annual"}
                  className={`flex items-center gap-2 rounded-full px-5 py-2 text-[0.8125rem] font-semibold transition-colors ${
                    cycle === "annual" ? "bg-ink text-on-dark" : "text-ink-2 hover:text-ink"
                  }`}
                >
                  Annual
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[0.625rem] font-bold ${
                      cycle === "annual" ? "bg-brand text-white" : "bg-brand-muted text-brand"
                    }`}
                  >
                    SAVE {ANNUAL_SAVING_PCT}%
                  </span>
                </button>
              </div>

              <div className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface py-1 pl-4 pr-1">
                <span className="text-[0.8125rem] font-medium text-ink-2">Employees</span>
                <button
                  type="button"
                  onClick={() => setSeats((s) => Math.max(1, s - 5))}
                  aria-label="Decrease employee count"
                  className="grid h-8 w-8 place-items-center rounded-full text-ink-2 hover:bg-brand-muted hover:text-brand"
                >
                  <Minus className="h-3.5 w-3.5" strokeWidth={3} />
                </button>
                <input
                  type="number"
                  inputMode="numeric"
                  value={seats}
                  onChange={(e) => setSeats(Math.max(1, Math.min(MAX_SELF_SERVE_SEATS * 2, Number(e.target.value) || 1)))}
                  aria-label="Number of employees"
                  className="w-14 bg-transparent text-center text-sm font-bold tabular-nums text-ink focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setSeats((s) => s + 5)}
                  aria-label="Increase employee count"
                  className="grid h-8 w-8 place-items-center rounded-full text-ink-2 hover:bg-brand-muted hover:text-brand"
                >
                  <Plus className="h-3.5 w-3.5" strokeWidth={3} />
                </button>
              </div>
            </div>
          </div>

          <div role="radiogroup" aria-label="Plan" className="mt-8 grid gap-5 lg:grid-cols-3">
            {PAID_PLANS.map((p) => {
              const selected = plan === p.id;
              const price = cycle === "annual" ? p.annual! : p.monthly!;
              const isOpen = expanded.includes(p.id);
              return (
                <div
                  key={p.id}
                  role="radio"
                  tabIndex={0}
                  aria-checked={selected}
                  onClick={() => choosePlan(p.id, p.minSeats)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      choosePlan(p.id, p.minSeats);
                    }
                  }}
                  className={`relative flex cursor-pointer flex-col rounded-md border bg-surface p-6 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                    selected
                      ? "border-brand shadow-[0_0_0_2px_var(--color-brand),0_18px_40px_-18px_rgba(239,108,0,0.45)]"
                      : "border-hairline hover:-translate-y-0.5 hover:border-brand/40"
                  }`}
                >
                  {p.featured && (
                    <span className="eyebrow absolute -top-3 left-6 rounded-full bg-brand px-3 py-1 text-white">
                      Most chosen
                    </span>
                  )}
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-xl font-bold tracking-tight text-ink">{p.name}</h3>
                    <span
                      className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 transition-colors ${
                        selected ? "border-brand bg-brand text-white" : "border-hairline-strong text-transparent"
                      }`}
                    >
                      <Check className="h-3.5 w-3.5" strokeWidth={3.5} />
                    </span>
                  </div>
                  <p className="mt-1.5 min-h-[2.5rem] text-[0.8125rem] leading-snug text-ink-2">{p.tagline}</p>

                  <div className="mt-4 flex items-baseline gap-1.5">
                    <span className="text-4xl font-bold tracking-[-0.03em] text-ink tabular-nums">
                      {CURRENCY}
                      {price}
                    </span>
                    <span className="text-[0.8125rem] text-ink-2">/ employee / month</span>
                  </div>
                  <p className="mt-1 text-xs text-ink-2">
                    {cycle === "annual" ? (
                      <>
                        Billed yearly · <span className="line-through">{CURRENCY}{p.monthly}</span> on monthly
                      </>
                    ) : (
                      "Billed monthly · excl. GST"
                    )}
                    {" · min. "}
                    {p.minSeats} employees
                  </p>

                  <div className="my-5 border-t border-hairline" />

                  {p.inheritsFrom && (
                    <p className="mb-3 text-[0.8125rem] font-semibold text-ink">Everything in {p.inheritsFrom}, plus:</p>
                  )}
                  <ul className="flex flex-col gap-2.5">
                    {p.features.map((f, i) => (
                      <li
                        key={f}
                        className={`items-start gap-2.5 text-[0.8125rem] leading-snug text-ink ${
                          i >= COLLAPSED_FEATURES && !isOpen ? "hidden lg:flex" : "flex"
                        }`}
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" strokeWidth={3} />
                        {f}
                      </li>
                    ))}
                  </ul>
                  {p.features.length > COLLAPSED_FEATURES && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setExpanded((cur) => (cur.includes(p.id) ? cur.filter((x) => x !== p.id) : [...cur, p.id]));
                      }}
                      className="mt-3 self-start text-[0.8125rem] font-semibold text-brand hover:underline lg:hidden"
                    >
                      {isOpen ? "Show fewer" : `Show all ${p.features.length} features`}
                    </button>
                  )}
                  {p.absent && (
                    <ul className={`mt-4 flex-col gap-2 border-t border-hairline pt-4 lg:flex ${isOpen ? "flex" : "hidden"}`}>
                      {p.absent.map((f) => (
                        <li key={f} className="flex items-start gap-2.5 text-[0.8125rem] leading-snug text-ink-3">
                          <X className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2.5} />
                          {f}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>

          <p className="mt-5 text-center text-[0.8125rem] text-ink-2">
            Need SSO, a self-hosted database, or more than {MAX_SELF_SERVE_SEATS} employees?{" "}
            <Link href="/#demo" className="font-semibold text-brand hover:underline">
              Talk to sales about Enterprise
            </Link>
            .
          </p>
        </div>

        {/* ── Step 2: workspace details + order summary ────────── */}
        <form onSubmit={handleSubmit} className="mt-16 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_400px]">
          <div className="rounded-md border border-hairline bg-surface p-6 sm:p-8">
            <div className="flex items-center gap-2.5">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ink text-xs font-bold text-on-dark">2</span>
              <h2 className="text-lg font-bold tracking-tight text-ink">Set up your workspace</h2>
            </div>

            <div className="mt-6 flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-ink-2">Organization name</label>
                <input
                  type="text"
                  required
                  value={organizationName}
                  onChange={(e) => handleOrganizationNameChange(e.target.value)}
                  className={inputClass}
                  placeholder="Acme Corp"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-ink-2">Organization code</label>
                <input
                  type="text"
                  required
                  autoCapitalize="none"
                  value={slug}
                  onChange={(e) => {
                    setSlug(e.target.value.toLowerCase());
                    setSlugTouched(true);
                  }}
                  className={inputClass}
                  placeholder="acme-corp"
                />
                <p className="mt-0.5 min-h-[1em] text-xs">
                  {slugHint ?? <span className="text-ink-2">Employees will use this to sign in and check in.</span>}
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs text-ink-2">Your name</label>
                  <input
                    type="text"
                    required
                    value={adminName}
                    onChange={(e) => setAdminName(e.target.value)}
                    className={inputClass}
                    placeholder="Jane Doe"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs text-ink-2">Your email</label>
                  <input
                    type="email"
                    required
                    value={adminEmail}
                    onChange={(e) => setAdminEmail(e.target.value)}
                    className={inputClass}
                    placeholder="jane@acme.com"
                  />
                </div>
              </div>
              <p className="-mt-1 text-xs text-ink-2">
                We&apos;ll email your account activation link here once payment is confirmed.
              </p>
            </div>
          </div>

          {/* Order summary — sticky on desktop */}
          <aside className="flex flex-col gap-4 lg:sticky lg:top-24">
            <div className="rounded-md bg-panel p-6 text-on-dark sm:p-7">
              <p className="eyebrow text-on-dark-3">Order summary</p>
              <div className="mt-3 flex items-baseline justify-between">
                <span className="text-xl font-bold">{selectedPlan.name}</span>
                <span className="text-[0.8125rem] text-on-dark-2">{cycle === "annual" ? "Billed yearly" : "Billed monthly"}</span>
              </div>

              <div className="mt-5 border-t border-hairline-dark pt-5 text-sm">
                {quoteError ? (
                  <p className="rounded-sm bg-bad-muted p-3 text-bad">{quoteError.error}</p>
                ) : (
                  quoteOk && (
                    <div className="flex flex-col gap-2.5">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-on-dark-2">
                          {formatPaise(quoteOk.pricePerSeatPaise)} × {seats} employees
                          {cycle === "annual" ? " × 12 mo" : ""}
                        </span>
                        <span className="font-semibold">{formatPaise(quoteOk.subtotalPaise)}</span>
                      </div>
                      <div className="flex items-center justify-between text-on-dark-2">
                        <span>GST (18%)</span>
                        <span>{formatPaise(quoteOk.taxPaise)}</span>
                      </div>
                      <div className="mt-2 flex items-baseline justify-between border-t border-hairline-dark pt-4">
                        <span className="font-bold">Total {cycle === "annual" ? "today" : "per month"}</span>
                        <span className="text-3xl font-bold tracking-[-0.03em] tabular-nums">
                          {formatPaise(quoteOk.amountPaise)}
                        </span>
                      </div>
                    </div>
                  )
                )}
              </div>

              <label className="mt-6 flex items-start gap-2 text-xs text-on-dark-2">
                <input
                  type="checkbox"
                  checked={acceptTerms}
                  onChange={(e) => setAcceptTerms(e.target.checked)}
                  className="mt-0.5 accent-[var(--color-brand)]"
                />
                I agree to the Terms of Service and Privacy Policy.
              </label>

              {error && <p className="mt-4 rounded-sm bg-bad-muted p-3 text-sm text-bad">{error}</p>}

              <button
                disabled={loading || !ready}
                className="mt-5 flex w-full items-center justify-between rounded-sm bg-brand px-4 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? "Starting checkout…" : "Continue to payment"}
                <ArrowRight className="h-4 w-4" />
              </button>
              <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-on-dark-3">
                <ShieldCheck className="h-3.5 w-3.5" /> Secure checkout
              </p>
            </div>

            <div className="rounded-md border border-hairline bg-surface p-5 text-[0.8125rem] text-ink-2">
              <ul className="flex flex-col gap-2.5">
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-ok" strokeWidth={3} />
                  Upgrade any time — the difference is pro-rated.
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-ok" strokeWidth={3} />
                  Deactivated employees stop billing next cycle; their history stays readable.
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-ok" strokeWidth={3} />
                  No hardware, no per-location charge, no charge for admin seats.
                </li>
              </ul>
            </div>

            <p className="text-center text-xs text-ink-2">
              Already have a workspace?{" "}
              <Link href="/signin" className="font-semibold text-brand hover:underline">
                Sign in
              </Link>
            </p>
          </aside>
        </form>
      </div>
    </div>
  );
}
