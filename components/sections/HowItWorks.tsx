"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionHeading from "../ui/SectionHeading";
import PhoneFrame from "../mock/PhoneFrame";
import {
  ConfirmScreen,
  GeofenceScreen,
  PinScreen,
  PresenceScreen,
  TimesheetScreen,
} from "../mock/PhoneScreens";
import { HOW_IT_WORKS } from "@/lib/content";
import { useIsoLayoutEffect } from "@/lib/useIsoLayoutEffect";

/**
 * The device column pins while the five steps scroll past it, and the screen
 * inside the phone cross-fades to match the step in view.
 *
 * On narrow viewports pinning is skipped entirely — a pinned 19.5:9 device
 * plus body copy does not fit a phone screen, so the steps become a plain
 * stacked list with the device above them.
 */
export default function HowItWorks() {
  const root = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);

  useIsoLayoutEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Each step panel owns a trigger that claims the active index while it
      // occupies the middle of the viewport.
      gsap.utils
        .toArray<HTMLElement>("[data-step]")
        .forEach((panel, index) => {
          ScrollTrigger.create({
            trigger: panel,
            start: "top 62%",
            end: "bottom 42%",
            onToggle: (self) => {
              if (self.isActive) setStep(index);
            },
          });
        });

      if (reduced) return;

      // Progress rail fill.
      gsap.fromTo(
        "[data-rail-fill]",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          transformOrigin: "top",
          scrollTrigger: {
            trigger: "[data-steps]",
            start: "top 62%",
            end: "bottom 62%",
            scrub: 0.4,
          },
        },
      );
    }, root);

    return () => ctx.revert();
  }, []);

  const screens = [
    <PinScreen key="pin" active={step === 0} />,
    <GeofenceScreen key="geo" active={step === 1} />,
    <ConfirmScreen key="confirm" active={step === 2} />,
    <PresenceScreen key="presence" active={step === 3} />,
    <TimesheetScreen key="sheet" active={step === 4} />,
  ];

  return (
    <section
      id="how-it-works"
      className="relative scroll-mt-24 border-b border-hairline py-20 md:py-28"
    >
      <div className="shell">
        <SectionHeading
          eyebrow="How it works"
          title={
            <>
              Five seconds for them.
              <br />
              A defensible record for you.
            </>
          }
          lede="Nothing here asks an employee to learn a new habit — they arrive, they hold a button, they get on with the day. The verification happens underneath."
        />

        <div ref={root} className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* ------------------------------------------------ device column */}
          <div className="lg:sticky lg:top-28 lg:h-fit lg:self-start">
            <div className="relative mx-auto flex w-full justify-center">
              <div
                aria-hidden
                className="absolute top-1/2 left-1/2 h-[24rem] w-[24rem] -translate-x-1/2 -translate-y-1/2 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, rgba(239,108,0,.1) 0%, rgba(251,249,247,0) 70%)",
                }}
              />
              {/* Capped against viewport height so the pinned column never
                  overflows on a short laptop screen. */}
              <PhoneFrame
                className="relative"
                width="min(19rem, max(16rem, 33vh))"
              >
                {screens.map((screen, i) => (
                  <div
                    key={i}
                    className="absolute inset-0"
                    style={{
                      opacity: step === i ? 1 : 0,
                      transform: `scale(${step === i ? 1 : 1.035})`,
                      transition:
                        "opacity .55s var(--ease-out-soft), transform .7s var(--ease-out-soft)",
                      pointerEvents: "none",
                    }}
                    aria-hidden={step !== i}
                  >
                    {screen}
                  </div>
                ))}
              </PhoneFrame>
            </div>

            {/* Step dots, also a legend of where you are */}
            <div className="mt-8 flex items-center justify-center gap-2">
              {HOW_IT_WORKS.map((s, i) => (
                <span
                  key={s.n}
                  className={`h-1 rounded-full transition-all duration-500 ${
                    step === i ? "w-8 bg-brand" : "w-4 bg-hairline-strong"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* -------------------------------------------------- step column */}
          <div data-steps className="relative">
            {/* Rail */}
            <div
              aria-hidden
              className="absolute top-2 bottom-2 left-[1.15rem] hidden w-px bg-hairline sm:block"
            >
              <div
                data-rail-fill
                className="h-full w-full origin-top scale-y-0 bg-brand"
              />
            </div>

            <ol className="space-y-4">
              {HOW_IT_WORKS.map((s, i) => {
                const on = step === i;
                return (
                  <li
                    key={s.n}
                    data-step
                    className="relative sm:pl-14"
                  >
                    {/* Node */}
                    <span
                      aria-hidden
                      className={`absolute top-[1.35rem] left-0 hidden h-[2.3rem] w-[2.3rem] place-items-center rounded-full border text-[0.68rem] font-bold tabular-nums transition-all duration-500 sm:grid ${
                        on
                          ? "border-brand bg-brand text-white"
                          : "border-hairline bg-bg text-ink-3"
                      }`}
                    >
                      {s.n}
                    </span>

                    <div
                      className={`rounded-md border p-5 transition-all duration-500 sm:p-6 ${
                        on
                          ? "border-hairline-strong bg-surface shadow-[0_2px_4px_rgba(26,21,18,.04),0_18px_36px_-18px_rgba(26,21,18,.16)]"
                          : "border-hairline bg-transparent"
                      }`}
                    >
                      <div className="flex flex-wrap items-center gap-3">
                        <h3
                          className={`text-[1.125rem] font-bold tracking-[-0.025em] transition-colors duration-500 md:text-[1.25rem] ${
                            on ? "text-ink" : "text-ink-2"
                          }`}
                        >
                          <span className="mr-2 font-bold text-brand tabular-nums sm:hidden">
                            {s.n}
                          </span>
                          {s.title}
                        </h3>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[0.6rem] font-semibold tracking-[0.08em] uppercase transition-colors duration-500 ${
                            on
                              ? "bg-brand-muted text-brand"
                              : "bg-surface-muted text-ink-3"
                          }`}
                        >
                          {s.meta}
                        </span>
                      </div>
                      <p
                        className={`mt-3 text-[0.9375rem] leading-relaxed transition-colors duration-500 ${
                          on ? "text-ink-2" : "text-ink-3"
                        }`}
                      >
                        {s.body}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
