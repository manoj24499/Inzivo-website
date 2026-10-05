"use client";

import { useEffect, useState } from "react";
import { Check, Delete, MapPin } from "lucide-react";
import Logo from "../Logo";

/**
 * The /kiosk screen as it looks on a shared tablet by the door: employee ID +
 * PIN, no account switching, and the alternating Check In / Check Out state
 * the real endpoint derives from the employee's last record of the day.
 */

const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "clear", "0", "del"];

const RECENT = [
  { name: "Neha Gupta", action: "in", at: "9:11 AM" },
  { name: "Imran Shaikh", action: "out", at: "9:08 AM" },
  { name: "Divya Rao", action: "in", at: "9:06 AM" },
  { name: "Riya Nair", action: "in", at: "9:04 AM" },
];

export default function KioskMock({ className = "" }: { className?: string }) {
  const [step, setStep] = useState(0);

  // Loop: type the 4-digit PIN, land on the confirmation, reset.
  useEffect(() => {
    const id = window.setInterval(() => setStep((s) => (s + 1) % 7), 700);
    return () => window.clearInterval(id);
  }, []);

  const filled = Math.min(4, step);
  const confirmed = step >= 5;

  return (
    <div
      className={`overflow-hidden rounded-lg border-[7px] border-[#0b0a09] bg-bg ${className}`}
      style={{
        boxShadow:
          "0 1px 3px rgba(26,21,18,.10), 0 26px 52px -14px rgba(26,21,18,.26)",
      }}
    >
      <div className="grid min-h-[20rem] grid-cols-[1.25fr_1fr]">
        {/* Left — entry pad */}
        <div className="flex flex-col p-4 sm:p-6">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-ink">
              <Logo className="h-5 w-5" />
              <span className="text-[0.8rem] font-bold tracking-[-0.03em]">
                Inzivo
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-ok-muted px-2 py-1">
              <MapPin className="h-2.5 w-2.5 text-ok" strokeWidth={3} />
              <span className="text-[0.56rem] font-semibold text-ok">
                Head office
              </span>
            </span>
          </div>

          {confirmed ? (
            <div className="mt-6 flex flex-1 flex-col items-center justify-center text-center">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-ok-muted">
                <Check className="h-7 w-7 text-ok" strokeWidth={3} />
              </span>
              <p className="mt-3.5 text-[1.05rem] font-bold tracking-[-0.03em]">
                Checked in, Riya
              </p>
              <p className="mt-1 text-[0.68rem] text-ink-2 tabular-nums">
                9:04 AM · General shift · on time
              </p>
            </div>
          ) : (
            <>
              <div className="mt-5">
                <p className="text-[1.05rem] font-bold tracking-[-0.03em]">
                  Tap in or out
                </p>
                <p className="mt-0.5 text-[0.66rem] text-ink-2">
                  Employee ID{" "}
                  <span className="font-semibold text-ink tabular-nums">
                    EMP-1042
                  </span>{" "}
                  · now enter your PIN
                </p>
              </div>

              <div className="mt-3.5 flex gap-2.5">
                {[0, 1, 2, 3].map((i) => (
                  <span
                    key={i}
                    className={`h-9 flex-1 rounded-sm border text-center leading-9 ${
                      i < filled
                        ? "border-brand bg-brand-muted text-[1rem] font-bold text-brand"
                        : "border-hairline-strong bg-surface"
                    }`}
                  >
                    {i < filled ? "•" : ""}
                  </span>
                ))}
              </div>

              <div className="mt-3 grid flex-1 grid-cols-3 gap-1.5 sm:gap-2">
                {KEYS.map((k) => (
                  <span
                    key={k}
                    className={`grid min-h-[2.1rem] place-items-center rounded-sm text-[0.85rem] font-semibold tabular-nums ${
                      k === "clear" || k === "del"
                        ? "bg-surface-muted text-[0.6rem] font-semibold tracking-[0.06em] text-ink-2 uppercase"
                        : "border border-hairline bg-surface text-ink"
                    }`}
                  >
                    {k === "del" ? (
                      <Delete className="h-3.5 w-3.5" />
                    ) : k === "clear" ? (
                      "Clear"
                    ) : (
                      k
                    )}
                  </span>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Right — the door-side activity feed */}
        {/* Slightly lifted off the section's own panel colour so the tablet
            keeps reading as a device rather than a hole in the page. */}
        <div className="flex flex-col border-l border-hairline-dark bg-[#312A23] p-4 sm:p-6">
          <p className="text-[0.56rem] font-semibold tracking-[0.14em] text-on-dark-3 uppercase">
            Just now
          </p>
          <div className="mt-3 space-y-2.5">
            {RECENT.map((r) => (
              <div
                key={r.name}
                className="flex items-center justify-between gap-2 border-b border-hairline-dark pb-2.5 last:border-0"
              >
                <span className="min-w-0">
                  <span className="block truncate text-[0.7rem] font-semibold text-on-dark">
                    {r.name}
                  </span>
                  <span className="text-[0.56rem] text-on-dark-3 tabular-nums">
                    {r.at}
                  </span>
                </span>
                <span
                  className={`shrink-0 rounded-full px-1.5 py-0.5 text-[0.54rem] font-bold tracking-[0.06em] uppercase ${
                    r.action === "in"
                      ? "bg-ok/20 text-[#8FD6B0]"
                      : "bg-on-dark/10 text-on-dark-2"
                  }`}
                >
                  {r.action === "in" ? "In" : "Out"}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-auto rounded-sm border border-hairline-dark p-2.5">
            <p className="text-[1.15rem] leading-none font-bold text-on-dark tabular-nums">
              71<span className="text-on-dark-3">/84</span>
            </p>
            <p className="mt-1 text-[0.56rem] text-on-dark-2">
              in the building right now
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
