"use client";

import { useState } from "react";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import Logo from "../Logo";

const SIZES = ["Under 25", "25–100", "100–500", "500+"];

type State = "idle" | "sending" | "done" | "error";

export default function DemoCta() {
  const [state, setState] = useState<State>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setState("sending");
    setError("");

    try {
      const res = await fetch("/api/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(data)),
      });
      if (!res.ok) throw new Error((await res.json()).error ?? "Failed");
      setState("done");
    } catch (err) {
      setState("error");
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  return (
    <section
      id="demo"
      className="relative scroll-mt-24 overflow-hidden bg-panel py-20 md:py-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(56% 46% at 24% 6%, rgba(239,108,0,.18) 0%, rgba(36,30,25,0) 70%)",
        }}
      />

      <div className="shell relative">
        <div className="grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* Pitch */}
          <div>
            <Logo className="h-11 w-11 text-on-dark" animate />
            <h2
              data-reveal="words"
              className="mt-7 text-h1 font-bold text-balance text-on-dark"
            >
              Bring a list of employees. We&rsquo;ll have you live this
              afternoon.
            </h2>
            <p
              data-reveal="up"
              data-reveal-delay="0.1"
              className="mt-6 max-w-xl text-[1.0625rem] leading-relaxed text-on-dark-2"
            >
              Twenty minutes, screen-shared, with your own org chart in front of
              us — geofence set, shifts loaded, one real check-in done by the end
              of the call. No slide deck.
            </p>

            <dl
              data-reveal
              data-reveal-group
              data-reveal-stagger="0.08"
              className="mt-10 grid gap-6 border-t border-hairline-dark pt-8 sm:grid-cols-3"
            >
              {[
                { k: "Same day", v: "Single-site rollout" },
                { k: "1–2 weeks", v: "Multi-site with rosters" },
                { k: "Free", v: "Migration from your current system" },
              ].map((s) => (
                <div key={s.k}>
                  <dt className="text-[1.0625rem] font-bold tracking-[-0.02em] text-brand-soft">
                    {s.k}
                  </dt>
                  <dd className="mt-1 text-[0.8125rem] leading-snug text-on-dark-2">
                    {s.v}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Form */}
          <div data-reveal="up" data-reveal-delay="0.12">
            <div className="rounded-lg border border-hairline-dark bg-panel-2 p-6 sm:p-8">
              {state === "done" ? (
                <div className="py-10 text-center">
                  <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-ok/20">
                    <Check className="h-7 w-7 text-[#8FD6B0]" strokeWidth={3} />
                  </span>
                  <h3 className="mt-5 text-[1.25rem] font-bold tracking-[-0.025em] text-on-dark">
                    Request received
                  </h3>
                  <p className="mx-auto mt-3 max-w-sm text-[0.9375rem] leading-relaxed text-on-dark-2">
                    We&rsquo;ll reply within one working day with two or three
                    slots. If it&rsquo;s urgent, write to us directly at
                    hello@trawos.com.
                  </p>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="space-y-4">
                  <h3 className="text-[1.0625rem] font-bold tracking-[-0.02em] text-on-dark">
                    Book a demo
                  </h3>

                  <Field label="Full name" name="name" placeholder="Riya Nair" />
                  <Field
                    label="Work email"
                    name="email"
                    type="email"
                    placeholder="riya@company.com"
                  />
                  <Field label="Company" name="company" placeholder="Acme Pvt Ltd" />

                  <fieldset>
                    <legend className="mb-2 text-[0.75rem] font-semibold text-on-dark-2">
                      Team size
                    </legend>
                    <div className="grid grid-cols-4 gap-1.5">
                      {SIZES.map((s, i) => (
                        <label
                          key={s}
                          className="cursor-pointer text-center"
                        >
                          <input
                            type="radio"
                            name="size"
                            value={s}
                            defaultChecked={i === 1}
                            className="peer sr-only"
                          />
                          <span className="block rounded-sm border border-hairline-dark px-1 py-2.5 text-[0.7rem] font-semibold text-on-dark-2 transition-colors peer-checked:border-brand peer-checked:bg-brand/15 peer-checked:text-brand-soft">
                            {s}
                          </span>
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <div>
                    <label
                      htmlFor="notes"
                      className="mb-2 block text-[0.75rem] font-semibold text-on-dark-2"
                    >
                      Anything specific? <span className="text-on-dark-3">(optional)</span>
                    </label>
                    <textarea
                      id="notes"
                      name="notes"
                      rows={3}
                      placeholder="We have 40 field staff and 3 branches, currently on fingerprint machines."
                      className="w-full resize-none rounded-sm border border-hairline-dark bg-panel px-3.5 py-3 text-[0.875rem] text-on-dark placeholder:text-on-dark-3 focus:border-brand focus:outline-none"
                    />
                  </div>

                  {state === "error" && (
                    <p className="rounded-sm bg-bad/20 px-3 py-2.5 text-[0.8125rem] text-[#E8A19C]">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={state === "sending"}
                    className="group flex min-h-[50px] w-full items-center justify-center gap-2 rounded-sm bg-on-dark text-[0.9375rem] font-semibold text-ink transition-colors hover:bg-white disabled:opacity-60"
                  >
                    {state === "sending" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending
                      </>
                    ) : (
                      <>
                        Request a demo
                        <ArrowRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-1"
                          strokeWidth={2.5}
                        />
                      </>
                    )}
                  </button>

                  <p className="text-center text-[0.6875rem] leading-relaxed text-on-dark-3">
                    We use this only to contact you about Trawos. No newsletter,
                    no third parties.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-2 block text-[0.75rem] font-semibold text-on-dark-2"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required
        placeholder={placeholder}
        className="w-full rounded-sm border border-hairline-dark bg-panel px-3.5 py-3 text-[0.875rem] text-on-dark placeholder:text-on-dark-3 focus:border-brand focus:outline-none"
      />
    </div>
  );
}
