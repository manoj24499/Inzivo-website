"use client";

import { useEffect, useState } from "react";
import { Bell, Camera, ChevronRight, Fingerprint, KeyRound, MapPin } from "lucide-react";
import { StatusBar } from "./PhoneFrame";

/* ==========================================================================
   The employee's own screen — what "self-service" actually looks like.
   Mirrors /my-page plus the mobile profile: their month, their leave
   balances, and the settings they control themselves.
   ========================================================================== */

const BALANCES = [
  { type: "Casual", left: 6, of: 12 },
  { type: "Sick", left: 9, of: 12 },
  { type: "Earned", left: 11, of: 18 },
];

const SETTINGS = [
  { icon: KeyRound, label: "Change PIN", sub: "Last changed 4 Aug" },
  { icon: Camera, label: "Profile photo", sub: "Updated 12 Sept" },
  { icon: Fingerprint, label: "Face ID unlock", sub: "On", toggle: true },
  { icon: MapPin, label: "Live location", sub: "Only while checked in", toggle: true },
];

export function SelfServiceScreen() {
  return (
    <div className="flex h-full flex-col bg-bg">
      <StatusBar />

      {/* mt-2 clears the dynamic-island cutout, which overlaps the very top
          of the screen area in PhoneFrame. */}
      <div className="mt-2 flex items-center gap-3 px-5">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand-muted text-[0.85rem] font-bold text-brand">
          RN
        </span>
        <span className="min-w-0">
          <span className="block truncate text-[1rem] font-bold tracking-[-0.03em]">
            Riya Nair
          </span>
          <span className="block truncate text-[0.68rem] text-ink-2 tabular-nums">
            EMP-1042 · General shift
          </span>
        </span>
      </div>

      {/* Their month */}
      <div className="mx-4 mt-4 rounded-md bg-panel p-4">
        <p className="text-[0.6rem] font-semibold tracking-[0.14em] text-on-dark-3 uppercase">
          September so far
        </p>
        <div className="mt-2.5 flex items-end justify-between">
          {[
            { v: "18", k: "Days" },
            { v: "159h", k: "Worked" },
            { v: "6h", k: "Overtime" },
          ].map((s) => (
            <span key={s.k}>
              <span className="block text-[1.3rem] leading-none font-bold text-on-dark tabular-nums">
                {s.v}
              </span>
              <span className="mt-1 block text-[0.56rem] tracking-[0.1em] text-on-dark-3 uppercase">
                {s.k}
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* Leave balances */}
      <div className="mt-4 px-4">
        <p className="text-[0.6rem] font-semibold tracking-[0.14em] text-ink-3 uppercase">
          Leave left
        </p>
        <div className="mt-2.5 space-y-2.5">
          {BALANCES.map((b) => (
            <div key={b.type}>
              <div className="flex items-baseline justify-between">
                <span className="text-[0.72rem] font-medium">{b.type}</span>
                <span className="text-[0.68rem] font-semibold text-ink-2 tabular-nums">
                  {b.left}
                  <span className="text-ink-3"> / {b.of}</span>
                </span>
              </div>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-surface-muted">
                <span
                  className="block h-full rounded-full bg-brand"
                  style={{ width: `${(b.left / b.of) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Things they change themselves */}
      <div className="mt-4 space-y-1.5 px-4 pb-6">
        {SETTINGS.map((s) => (
          <div
            key={s.label}
            className="flex items-center gap-2.5 rounded-sm border border-hairline bg-surface px-3 py-2.5"
          >
            <s.icon className="h-3.5 w-3.5 shrink-0 text-ink-2" strokeWidth={2.25} />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[0.72rem] font-semibold">
                {s.label}
              </span>
              <span className="block text-[0.58rem] text-ink-3">{s.sub}</span>
            </span>
            {s.toggle ? (
              <span className="flex h-4 w-7 shrink-0 items-center rounded-full bg-brand px-0.5">
                <span className="ml-auto h-3 w-3 rounded-full bg-white" />
              </span>
            ) : (
              <ChevronRight className="h-3.5 w-3.5 shrink-0 text-ink-3" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ==========================================================================
   Push notifications — the other half of "they stop emailing HR".
   Cycles so the stack feels live rather than pasted on.
   ========================================================================== */

const PUSHES = [
  {
    tone: "brand" as const,
    title: "Your shift starts in 30 minutes",
    body: "General shift · 9:00 AM · 10 min grace",
    at: "8:30 AM",
  },
  {
    tone: "ok" as const,
    title: "Leave approved",
    body: "Casual · 24–25 Sept · approved by Arun M.",
    at: "Yesterday",
  },
  {
    tone: "warn" as const,
    title: "You're still checked in",
    body: "6:40 PM · tap to check out before you head home",
    at: "6:40 PM",
  },
];

const TONES = {
  brand: "bg-brand",
  ok: "bg-ok",
  warn: "bg-warn",
};

export function NotificationStack() {
  const [live, setLive] = useState(0);

  useEffect(() => {
    const id = window.setInterval(
      () => setLive((n) => (n + 1) % PUSHES.length),
      2400,
    );
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="w-full space-y-2.5">
      {PUSHES.map((p, i) => {
        const isLive = i === live;
        return (
          <div
            key={p.title}
            className="flex items-start gap-3 rounded-md border border-hairline-dark bg-panel-2/90 p-3.5 backdrop-blur transition-all duration-500"
            style={{
              // The "just arrived" one lifts and brightens; the rest sit back.
              transform: isLive ? "translateX(0) scale(1)" : "translateX(10px) scale(.985)",
              opacity: isLive ? 1 : 0.55,
            }}
          >
            <span
              className={`mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-sm ${TONES[p.tone]}/20`}
            >
              <Bell
                className={`h-3.5 w-3.5 ${
                  p.tone === "brand"
                    ? "text-brand-soft"
                    : p.tone === "ok"
                      ? "text-[#8FD6B0]"
                      : "text-[#E3C173]"
                }`}
                strokeWidth={2.5}
              />
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex items-baseline justify-between gap-2">
                <span className="truncate text-[0.78rem] font-semibold text-on-dark">
                  {p.title}
                </span>
                <span className="shrink-0 text-[0.58rem] text-on-dark-3 tabular-nums">
                  {p.at}
                </span>
              </span>
              <span className="mt-1 block text-[0.66rem] leading-snug text-on-dark-2">
                {p.body}
              </span>
            </span>
          </div>
        );
      })}
    </div>
  );
}
