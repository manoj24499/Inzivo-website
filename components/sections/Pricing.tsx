"use client";

import { useState } from "react";
import { Check, Minus, Plus } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import { ANNUAL_SAVING_PCT, CURRENCY, MAX_SELF_SERVE_SEATS, PLANS, computeTotal } from "@/lib/pricing";
import { trialUrl } from "@/lib/links";

const SEAT_STEP = 5;
// A sanity ceiling on the input itself (typos, pasted garbage) — distinct
// from MAX_SELF_SERVE_SEATS, which is the business rule that switches each
// plan card to "talk to sales" instead of a computed total. Seats must be
// able to go past MAX_SELF_SERVE_SEATS for that state to ever be reachable.
const SEAT_INPUT_CEILING = 100_000;

function clampSeats(n: number): number {
  if (!Number.isFinite(n)) return 1;
  return Math.min(SEAT_INPUT_CEILING, Math.max(1, Math.round(n)));
}

export default function Pricing() {
  const [annual, setAnnual] = useState(true);
  // Shared across every plan card — Growth's own minimum, since it's the
  // "Most chosen" plan and a reasonable default headcount to price against.
  const [seats, setSeats] = useState(20);

  return (
    <section
      id="pricing"
      className="relative scroll-mt-24 border-b border-hairline py-20 md:py-28"
    >
      <div className="shell">
        <SectionHeading
          eyebrow="Pricing"
          title="Per employee, per month. Nothing else."
          lede="No setup fee, no hardware, no per-location charge, no charge for admin seats. Deactivate someone and they stop billing next cycle — their history stays readable for free."
          align="center"
        />

        {/* Billing toggle */}
        <div
          data-reveal="up"
          className="mt-10 flex flex-col items-center gap-3"
        >
          <div
            role="group"
            aria-label="Billing period"
            className="inline-flex items-center gap-1 rounded-full border border-hairline bg-surface p-1"
          >
            <button
              type="button"
              onClick={() => setAnnual(false)}
              aria-pressed={!annual}
              className={`rounded-full px-5 py-2 text-[0.8125rem] font-semibold transition-colors duration-200 ${
                !annual ? "bg-ink text-on-dark" : "text-ink-2 hover:text-ink"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              aria-pressed={annual}
              className={`flex items-center gap-2 rounded-full px-5 py-2 text-[0.8125rem] font-semibold transition-colors duration-200 ${
                annual ? "bg-ink text-on-dark" : "text-ink-2 hover:text-ink"
              }`}
            >
              Annual
              <span
                className={`rounded-full px-1.5 py-0.5 text-[0.625rem] font-bold ${
                  annual ? "bg-brand text-white" : "bg-brand-muted text-brand"
                }`}
              >
                −{ANNUAL_SAVING_PCT}%
              </span>
            </button>
          </div>
          <a
            href={trialUrl()}
            className="text-[0.75rem] text-ink-3 underline decoration-hairline underline-offset-2 transition-colors duration-200 hover:text-brand"
          >
            Or start a 14-day free trial of every Scale feature — no card required
          </a>

          <div className="mt-2 flex items-center gap-3">
            <span className="text-[0.75rem] text-ink-3">Your employees</span>
            <div className="inline-flex items-center gap-1 rounded-full border border-hairline bg-surface px-1.5 py-1">
              <button
                type="button"
                onClick={() => setSeats((s) => clampSeats(s - SEAT_STEP))}
                aria-label="Decrease employee count"
                className="grid h-7 w-7 place-items-center rounded-full text-ink-2 transition-colors duration-200 hover:bg-brand-muted hover:text-brand"
              >
                <Minus className="h-3.5 w-3.5" strokeWidth={3} />
              </button>
              <input
                type="number"
                inputMode="numeric"
                value={seats}
                onChange={(e) => setSeats(clampSeats(Number(e.target.value)))}
                min={1}
                max={SEAT_INPUT_CEILING}
                aria-label="Number of employees"
                className="w-14 bg-transparent text-center text-[0.875rem] font-semibold text-ink tabular-nums focus:outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
              />
              <button
                type="button"
                onClick={() => setSeats((s) => clampSeats(s + SEAT_STEP))}
                aria-label="Increase employee count"
                className="grid h-7 w-7 place-items-center rounded-full text-ink-2 transition-colors duration-200 hover:bg-brand-muted hover:text-brand"
              >
                <Plus className="h-3.5 w-3.5" strokeWidth={3} />
              </button>
            </div>
          </div>
        </div>

        {/* Plans */}
        <div
          data-reveal
          data-reveal-group
          data-reveal-stagger="0.08"
          className="mt-12 grid gap-4 lg:grid-cols-4"
        >
          {PLANS.map((plan) => {
            const price = annual ? plan.annual : plan.monthly;
            const featured = plan.featured;
            const total = computeTotal(plan, annual, seats);
            const overMax = seats > MAX_SELF_SERVE_SEATS;

            return (
              <div
                key={plan.id}
                className={`relative flex flex-col rounded-lg p-6 transition-transform duration-300 ${
                  featured
                    ? "bg-panel text-on-dark lg:-my-3 lg:shadow-[0_2px_4px_rgba(26,21,18,.08),0_30px_60px_-24px_rgba(26,21,18,.34)]"
                    : "border border-hairline bg-surface"
                }`}
              >
                {featured && (
                  <span className="absolute -top-2.5 left-6 rounded-full bg-brand px-2.5 py-1 text-[0.625rem] font-bold tracking-[0.1em] text-white uppercase">
                    Most chosen
                  </span>
                )}

                <h3
                  className={`text-[1.0625rem] font-bold tracking-[-0.02em] ${featured ? "text-on-dark" : "text-ink"}`}
                >
                  {plan.name}
                </h3>
                <p
                  className={`mt-2 min-h-[2.75rem] text-[0.8125rem] leading-snug ${featured ? "text-on-dark-2" : "text-ink-2"}`}
                >
                  {plan.tagline}
                </p>

                {/* Price */}
                <div className="mt-6 flex items-baseline gap-1.5">
                  {price === null ? (
                    <span
                      className={`text-[2.25rem] leading-none font-bold tracking-[-0.04em] ${featured ? "text-on-dark" : "text-ink"}`}
                    >
                      Custom
                    </span>
                  ) : (
                    <>
                      <span
                        className={`text-[1.125rem] font-semibold ${featured ? "text-on-dark-2" : "text-ink-2"}`}
                      >
                        {CURRENCY}
                      </span>
                      <span
                        className={`text-[2.75rem] leading-none font-bold tracking-[-0.045em] tabular-nums ${featured ? "text-on-dark" : "text-ink"}`}
                      >
                        {price}
                      </span>
                      <span
                        className={`text-[0.8125rem] ${featured ? "text-on-dark-2" : "text-ink-2"}`}
                      >
                        /employee/mo
                      </span>
                    </>
                  )}
                </div>

                <p
                  className={`mt-2 text-[0.6875rem] ${featured ? "text-on-dark-3" : "text-ink-3"}`}
                >
                  {price === null
                    ? "Priced on seats, hosting and term"
                    : annual
                      ? `Billed yearly · ${CURRENCY}${plan.monthly} if monthly`
                      : "Billed monthly · cancel any time"}
                  {plan.minSeats ? ` · min ${plan.minSeats} seats` : ""}
                </p>

                {total &&
                  (overMax ? (
                    <p
                      className={`mt-3 text-[0.75rem] font-semibold ${featured ? "text-on-dark-2" : "text-ink-2"}`}
                    >
                      For {seats.toLocaleString("en-IN")} employees, talk to sales.
                    </p>
                  ) : (
                    <p
                      className={`mt-3 rounded-sm px-2.5 py-2 text-[0.75rem] leading-snug font-semibold ${
                        featured ? "bg-white/10 text-on-dark" : "bg-brand-muted text-brand"
                      }`}
                    >
                      {CURRENCY}
                      {total.perMonth.toLocaleString("en-IN")}/mo for {total.effectiveSeats.toLocaleString("en-IN")}{" "}
                      employees
                      {seats < total.effectiveSeats ? ` (min ${plan.minSeats})` : ""}
                      {annual ? (
                        <>
                          {" "}
                          · {CURRENCY}
                          {total.billedNow.toLocaleString("en-IN")} billed yearly
                        </>
                      ) : null}{" "}
                      · +GST
                    </p>
                  ))}

                <a
                  href={
                    plan.id === "enterprise" || overMax
                      ? "#demo"
                      : `/signup?plan=${plan.id}&cycle=${annual ? "annual" : "monthly"}&seats=${total?.effectiveSeats ?? seats}`
                  }
                  className={`mt-6 grid min-h-[50px] place-items-center rounded-sm text-[0.875rem] font-semibold transition-colors duration-200 ${
                    featured
                      ? "bg-on-dark text-ink hover:bg-white"
                      : "border border-brand text-brand hover:bg-brand-muted"
                  }`}
                >
                  {plan.id === "enterprise" || overMax ? "Talk to sales" : plan.cta}
                </a>

                {/* Features */}
                <div
                  className={`mt-6 border-t pt-6 ${featured ? "border-hairline-dark" : "border-hairline"}`}
                >
                  {plan.inheritsFrom && (
                    <p
                      className={`mb-3.5 text-[0.75rem] font-semibold ${featured ? "text-brand-soft" : "text-brand"}`}
                    >
                      Everything in {plan.inheritsFrom}, plus:
                    </p>
                  )}
                  <ul className="space-y-2.5">
                    {plan.features.map((f) => (
                      <li key={f} className="flex gap-2.5">
                        <Check
                          className={`mt-[0.2rem] h-3.5 w-3.5 shrink-0 ${featured ? "text-brand-soft" : "text-brand"}`}
                          strokeWidth={3}
                        />
                        <span
                          className={`text-[0.8125rem] leading-snug ${featured ? "text-on-dark-2" : "text-ink-2"}`}
                        >
                          {f}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {plan.absent && (
                    <ul
                      className={`mt-4 space-y-2 border-t pt-4 ${featured ? "border-hairline-dark" : "border-hairline"}`}
                    >
                      {plan.absent.map((f) => (
                        <li key={f} className="flex gap-2.5">
                          <Minus
                            className={`mt-[0.2rem] h-3.5 w-3.5 shrink-0 ${featured ? "text-on-dark-3" : "text-ink-3"}`}
                            strokeWidth={3}
                          />
                          <span
                            className={`text-[0.8125rem] leading-snug line-through ${featured ? "text-on-dark-3" : "text-ink-3"}`}
                          >
                            {f}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Worked example — the question every buyer actually asks. Prices
            the Growth plan annually at the visitor's own seat count above,
            regardless of which billing toggle is currently selected — this
            block is deliberately always the annual Growth figure, the
            plan's headline number. */}
        {(() => {
          const growth = PLANS.find((p) => p.id === "growth")!;
          const example = computeTotal(growth, true, seats);
          if (!example) return null;
          return (
            <div
              data-reveal="up"
              className="mx-auto mt-12 flex max-w-3xl flex-col items-center gap-5 rounded-md border border-hairline bg-surface p-6 text-center sm:flex-row sm:text-left"
            >
              <span className="shrink-0 rounded-sm bg-brand-muted px-3.5 py-2.5 text-[1.5rem] font-bold tracking-[-0.03em] text-brand tabular-nums">
                {CURRENCY}
                {example.perMonth.toLocaleString("en-IN")}
              </span>
              <p className="text-[0.9375rem] leading-relaxed text-ink-2">
                <span className="font-semibold text-ink">
                  What a {example.effectiveSeats.toLocaleString("en-IN")}-person company pays.
                </span>{" "}
                Growth, billed annually, at {CURRENCY}
                {growth.annual} per employee per month — covering unlimited
                locations, shift rosters, the full leave and overtime
                workflow, and as many admin accounts as you need. GST extra.
              </p>
            </div>
          );
        })()}
      </div>
    </section>
  );
}
