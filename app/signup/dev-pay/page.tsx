import { notFound } from "next/navigation";
import { Check, FlaskConical, Lock, ShieldCheck, X } from "lucide-react";
import Logo from "@/components/Logo";
import { CURRENCY } from "@/lib/pricing";

/**
 * Stand-in for a real gateway's hosted checkout page — mirrors checkin-app's
 * own app/signup/dev-pay (only ever linked to from lib/billing/adapters/
 * fake.ts's createCheckout, which itself refuses to run in production, so
 * this page is harmless dead weight rather than a real risk if it were ever
 * reached there). This one is what a brand-new org's signup lands on now
 * that the whole journey runs from this site instead of checkin-app's own
 * pages; an already-signed-in admin's plan change still lands on
 * checkin-app's copy of this same page (see the fake adapter's own comment
 * on why there are two).
 */

const STEPS = [
  { label: "Plan", state: "done" },
  { label: "Workspace", state: "done" },
  { label: "Payment", state: "active" },
  { label: "Activate", state: "todo" },
] as const;

export default async function DevPayPage({
  searchParams,
}: {
  searchParams: Promise<{
    ref?: string;
    checkoutId?: string;
    amount?: string;
    currency?: string;
    successUrl?: string;
    cancelUrl?: string;
  }>;
}) {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  const { ref, checkoutId, amount, currency, successUrl, cancelUrl } = await searchParams;
  if (!ref || !checkoutId || !amount || !successUrl || !cancelUrl) notFound();

  const amountDisplay = `${CURRENCY}${(Number(amount) / 100).toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;

  const hidden = (
    <>
      <input type="hidden" name="ref" value={ref} />
      <input type="hidden" name="checkoutId" value={checkoutId} />
      <input type="hidden" name="amount" value={amount} />
      <input type="hidden" name="currency" value={currency ?? "INR"} />
      <input type="hidden" name="successUrl" value={successUrl} />
      <input type="hidden" name="cancelUrl" value={cancelUrl} />
    </>
  );

  return (
    <div className="relative isolate flex min-h-screen items-center justify-center overflow-hidden px-4 pb-16 pt-28">
      {/* Backdrop: slow gradient blobs + a faint dot field */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="pay-blob absolute -left-[10%] top-[8%] h-[30rem] w-[30rem] rounded-full bg-brand/25 blur-[90px]" />
        <div
          className="pay-blob absolute -right-[8%] top-[30%] h-[28rem] w-[28rem] rounded-full bg-[#f7b27a]/40 blur-[90px]"
          style={{ animationDelay: "-6s" }}
        />
        <div
          className="pay-blob absolute bottom-[-10%] left-[30%] h-[26rem] w-[26rem] rounded-full bg-[#ffd9b8]/60 blur-[90px]"
          style={{ animationDelay: "-12s" }}
        />
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage: "radial-gradient(var(--color-hairline-strong) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
            maskImage: "radial-gradient(60% 60% at 50% 45%, #000 10%, transparent 100%)",
            WebkitMaskImage: "radial-gradient(60% 60% at 50% 45%, #000 10%, transparent 100%)",
          }}
        />
      </div>

      <div className="pay-rise w-full max-w-[460px]">
        {/* Progress */}
        <ol className="mb-6 flex items-center justify-between px-1" aria-label="Signup progress">
          {STEPS.map((s, i) => (
            <li key={s.label} className="flex flex-1 items-center last:flex-none">
              <div className="flex flex-col items-center gap-1.5">
                <span
                  className={`grid h-7 w-7 place-items-center rounded-full text-xs font-bold ${
                    s.state === "done"
                      ? "bg-ok text-white"
                      : s.state === "active"
                        ? "pay-step-active bg-brand text-white"
                        : "border border-hairline-strong bg-surface text-ink-3"
                  }`}
                >
                  {s.state === "done" ? <Check className="h-4 w-4" strokeWidth={3} /> : i + 1}
                </span>
                <span
                  className={`text-[0.6875rem] font-semibold ${s.state === "todo" ? "text-ink-3" : "text-ink"}`}
                >
                  {s.label}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <span
                  className={`mx-2 mb-5 h-0.5 flex-1 rounded-full ${s.state === "done" ? "bg-ok" : "bg-hairline-strong"}`}
                />
              )}
            </li>
          ))}
        </ol>

        {/* Receipt card */}
        <div className="overflow-hidden rounded-lg border border-hairline bg-surface shadow-[0_30px_70px_-30px_rgba(26,21,18,0.35)]">
          <div className="pay-stripes flex items-center justify-center gap-2 border-b border-warn/30 bg-warn-muted px-4 py-2 text-[0.6875rem] font-bold uppercase tracking-[0.1em] text-warn">
            <FlaskConical className="h-3.5 w-3.5" /> Test mode · no real money
          </div>

          <div className="p-6 sm:p-8">
            <div className="flex items-center gap-3 text-ink">
              <Logo animate className="h-8 w-8" />
              <span className="text-lg font-bold tracking-[-0.03em]">Trawos</span>
              <span className="ml-auto inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-medium text-ink-2">
                <Lock className="h-3.5 w-3.5" /> Secure checkout
              </span>
            </div>

            <h1 className="mt-6 text-[1.625rem] font-bold leading-tight tracking-[-0.03em] text-ink">
              Complete your payment
            </h1>
            <p className="mt-1.5 text-sm text-ink-2">
              This stands in for a real gateway&apos;s hosted checkout. Pick an outcome to test the rest of the signup
              flow.
            </p>

            {/* Amount */}
            <div className="mt-6 rounded-md bg-panel p-5 text-on-dark">
              <p className="eyebrow text-on-dark-3">Amount due</p>
              <p className="mt-1 text-[2.5rem] font-bold leading-none tracking-[-0.04em] tabular-nums">
                {amountDisplay}
              </p>
              <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-hairline-dark pt-3 text-xs text-on-dark-2">
                <span className="shrink-0">Reference</span>
                <span className="min-w-0 break-all text-right font-mono text-on-dark">{ref}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-6 flex flex-col gap-3">
              <form action="/api/signup/dev-pay" method="POST">
                {hidden}
                <input type="hidden" name="outcome" value="succeeded" />
                <button className="pay-shimmer relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-sm bg-brand px-4 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark">
                  <ShieldCheck className="h-4 w-4" /> Simulate success
                </button>
              </form>
              <form action="/api/signup/dev-pay" method="POST">
                {hidden}
                <input type="hidden" name="outcome" value="failed" />
                <button className="flex w-full items-center justify-center gap-2 rounded-sm border border-hairline-strong px-4 py-3 text-sm font-semibold text-ink-2 transition-colors hover:border-bad/40 hover:bg-bad-muted hover:text-bad">
                  <X className="h-4 w-4" /> Simulate failure
                </button>
              </form>
            </div>
          </div>
        </div>

        <p className="mt-5 flex items-center justify-center gap-1.5 text-xs text-ink-2">
          <Lock className="h-3.5 w-3.5" /> Your workspace is created as soon as payment is confirmed.
        </p>
      </div>
    </div>
  );
}
