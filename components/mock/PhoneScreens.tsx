"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  Check,
  ChevronRight,
  Delete,
  MapPin,
  Radio,
  ShieldCheck,
} from "lucide-react";
import { StatusBar } from "./PhoneFrame";

/* ==========================================================================
   Screen 1 — PIN entry
   Mirrors CheckInOutScreen: geofence chip, 4-dot progress, custom keypad.
   ========================================================================== */

const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "del"];

export function PinScreen({ active }: { active: boolean }) {
  const [filled, setFilled] = useState(0);

  // Type the PIN in, pause, clear, repeat — but only while this screen is the
  // visible one, so four hidden screens aren't burning timers off-view.
  // Nothing is reset on deactivation: the screen is invisible by then, and the
  // loop picks up cleanly on the next activation.
  useEffect(() => {
    if (!active) return;
    let n = 0;
    const id = window.setInterval(() => {
      n = n >= 4 ? 0 : n + 1;
      setFilled(n);
    }, 620);
    return () => window.clearInterval(id);
  }, [active]);

  return (
    <div className="flex h-full flex-col bg-bg">
      <StatusBar />

      <div className="flex items-center gap-3 px-5 pb-1">
        <ArrowLeft className="h-[1.1rem] w-[1.1rem] text-ink-2" />
        <span className="text-[0.95rem] font-semibold">Check in</span>
      </div>

      <div className="mt-4 px-5">
        <div className="inline-flex items-center gap-2 rounded-full bg-ok-muted px-3 py-1.5">
          <MapPin className="h-3.5 w-3.5 text-ok" strokeWidth={2.5} />
          <span className="text-[0.7rem] font-semibold text-ok">
            Inside office · 38 m
          </span>
        </div>
        <p className="mt-4 text-[1.35rem] font-bold tracking-[-0.03em]">
          Enter your PIN
        </p>
        <p className="mt-1 text-[0.78rem] text-ink-2">
          Riya Nair · EMP-1042 · General shift
        </p>
      </div>

      {/* Dot indicator */}
      <div className="mt-6 flex justify-center gap-3.5">
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className={`h-[0.7rem] w-[0.7rem] rounded-full border transition-all duration-200 ${
              i < filled
                ? "scale-110 border-brand bg-brand"
                : "border-hairline-strong bg-transparent"
            }`}
          />
        ))}
      </div>

      <div className="mx-5 mt-6 rounded-sm border border-hairline bg-surface p-3">
        <p className="text-[0.66rem] leading-snug text-ink-2">
          Forgotten your PIN? Ask an admin to regenerate it — the old one stops
          working the moment they do.
        </p>
      </div>

      {/* Keypad */}
      <div className="mt-auto grid grid-cols-3 gap-2 px-5 pb-7">
        {KEYS.map((k, i) =>
          k === "" ? (
            <span key={i} />
          ) : (
            <span
              key={i}
              className={`grid h-[3.1rem] place-items-center rounded-sm text-[1.15rem] font-semibold tabular-nums ${
                k === "del"
                  ? "text-ink-2"
                  : "bg-surface text-ink shadow-[0_1px_2px_rgba(26,21,18,.05)]"
              }`}
            >
              {k === "del" ? <Delete className="h-[1.15rem] w-[1.15rem]" /> : k}
            </span>
          ),
        )}
      </div>
    </div>
  );
}

/* ==========================================================================
   Screen 2 — geofence check
   ========================================================================== */

export function GeofenceScreen({ active }: { active: boolean }) {
  const [metres, setMetres] = useState(214);

  // Walk the distance down toward the office so the ring visibly "locks on",
  // then wrap back out to the far edge and do it again.
  useEffect(() => {
    if (!active) return;
    const id = window.setInterval(() => {
      setMetres((m) => (m <= 38 ? 214 : Math.max(38, Math.round(m * 0.78))));
    }, 520);
    return () => window.clearInterval(id);
  }, [active]);

  const inside = metres <= 60;

  return (
    <div className="flex h-full flex-col bg-bg">
      <StatusBar />

      <div className="px-5">
        <span className="eyebrow text-ink-3">Step 2 of 3</span>
        <p className="mt-2 text-[1.35rem] font-bold tracking-[-0.03em]">
          Confirming where you are
        </p>
      </div>

      {/* Radar */}
      <div className="relative mx-auto mt-7 aspect-square w-[74%]">
        <div className="absolute inset-0 rounded-full border border-hairline" />
        <div className="absolute inset-[14%] rounded-full border border-hairline" />
        <div className="absolute inset-[30%] rounded-full border border-hairline" />
        <div className="absolute inset-[46%] rounded-full border border-hairline" />

        {/* sweep */}
        <div className="radar-sweep absolute inset-0 rounded-full">
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background:
                "conic-gradient(from 0deg, rgba(239,108,0,.28) 0deg, rgba(239,108,0,0) 62deg, rgba(239,108,0,0) 360deg)",
            }}
          />
        </div>

        {/* office pin at centre */}
        <div className="absolute inset-0 grid place-items-center">
          <div className="relative grid h-11 w-11 place-items-center rounded-full bg-brand-muted">
            <span className="pulse-ring absolute inset-0 rounded-full border-2 border-brand" />
            <MapPin className="h-5 w-5 text-brand" strokeWidth={2.5} />
          </div>
        </div>

        {/* the employee dot, tracking inward */}
        <div
          className="absolute top-1/2 left-1/2 h-3 w-3 rounded-full border-2 border-bg bg-ink shadow-sm"
          style={{
            transform: `translate(-50%,-50%) translate(${Math.min(120, metres * 0.42)}px, ${Math.min(74, metres * 0.26)}px)`,
            transition: "transform .5s cubic-bezier(.16,1,.3,1)",
          }}
        />
      </div>

      <div className="mt-7 px-5">
        <div
          className={`rounded-sm border p-4 transition-colors duration-300 ${
            inside
              ? "border-ok/25 bg-ok-muted"
              : "border-warn/25 bg-warn-muted"
          }`}
        >
          <div className="flex items-baseline justify-between gap-2">
            <span
              className={`text-[0.62rem] leading-tight font-semibold tracking-[0.12em] uppercase ${inside ? "text-ok" : "text-warn"}`}
            >
              {inside ? "Inside geofence" : "Approaching office"}
            </span>
            <span
              className={`shrink-0 text-[1.05rem] font-bold whitespace-nowrap tabular-nums ${inside ? "text-ok" : "text-warn"}`}
            >
              {metres} m
            </span>
          </div>
          <p className="mt-1.5 text-[0.75rem] leading-snug text-ink-2">
            Head office · 150 m radius. Re-checked on the server when you
            confirm.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   Screen 3 — photo + hold-to-confirm
   ========================================================================== */

export function ConfirmScreen({ active }: { active: boolean }) {
  const [progress, setProgress] = useState(0);
  const raf = useRef(0);

  // Hold, fill, hold at full, release. The ring is the app's real
  // HoldToConfirmRing interaction (~1.1s to commit).
  useEffect(() => {
    if (!active) return;
    let start = performance.now();
    const CYCLE = 2600;

    const tick = (now: number) => {
      const t = (now - start) % CYCLE;
      if (t < 1100) setProgress(t / 1100);
      else if (t < 2000) setProgress(1);
      else setProgress(0);
      if (t > CYCLE - 16) start = now;
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [active]);

  const R = 52;
  const C = 2 * Math.PI * R;
  const done = progress >= 1;

  return (
    <div className="flex h-full flex-col bg-panel">
      <StatusBar dark />

      <div className="px-5">
        <span className="eyebrow text-on-dark-3">Step 3 of 3</span>
        <p className="mt-2 text-[1.35rem] font-bold tracking-[-0.03em] text-on-dark">
          Hold to check in
        </p>
      </div>

      {/* Viewfinder */}
      <div className="relative mx-auto mt-6 aspect-[3/3.4] w-[76%] overflow-hidden rounded-md bg-panel-2">
        {/* stand-in for the camera feed: a soft portrait vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(58% 48% at 50% 40%, rgba(247,178,122,.34) 0%, rgba(36,30,25,0) 70%), linear-gradient(180deg,#2c2520 0%,#201a16 100%)",
          }}
        />
        {/* head + shoulders silhouette */}
        <svg
          viewBox="0 0 100 120"
          className="absolute inset-0 h-full w-full"
          aria-hidden
        >
          <circle cx="50" cy="44" r="19" fill="rgba(247,243,239,.13)" />
          <path
            d="M18 120c0-19 14.3-31 32-31s32 12 32 31Z"
            fill="rgba(247,243,239,.13)"
          />
        </svg>
        {/* face guide */}
        <div className="absolute inset-0 grid place-items-center">
          <div
            className={`h-[62%] w-[58%] rounded-[46%] border-2 transition-colors duration-300 ${done ? "border-ok" : "border-brand-soft/70"}`}
          />
        </div>
        {/* corner ticks */}
        {[
          "top-3 left-3 border-t-2 border-l-2",
          "top-3 right-3 border-t-2 border-r-2",
          "bottom-3 left-3 border-b-2 border-l-2",
          "bottom-3 right-3 border-b-2 border-r-2",
        ].map((pos) => (
          <span
            key={pos}
            className={`absolute h-4 w-4 border-on-dark-3 ${pos}`}
          />
        ))}
        <div className="absolute inset-x-0 bottom-0 flex items-center gap-1.5 bg-gradient-to-t from-black/55 to-transparent px-3 pt-8 pb-2.5">
          <ShieldCheck className="h-3.5 w-3.5 text-brand-soft" strokeWidth={2.5} />
          <span className="text-[0.66rem] font-medium text-on-dark-2">
            Presence photo attached to this record
          </span>
        </div>
      </div>

      {/* Hold ring */}
      <div className="mt-auto grid place-items-center pb-9">
        <div className="relative grid h-[8.5rem] w-[8.5rem] place-items-center">
          <svg
            viewBox="0 0 120 120"
            className="absolute inset-0 h-full w-full -rotate-90"
          >
            <circle
              cx="60"
              cy="60"
              r={R}
              fill="none"
              stroke="rgba(247,243,239,.14)"
              strokeWidth="5"
            />
            <circle
              cx="60"
              cy="60"
              r={R}
              fill="none"
              stroke={done ? "#2E6F52" : "#ef6c00"}
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray={C}
              strokeDashoffset={C * (1 - progress)}
            />
          </svg>
          <div className="grid h-[6.4rem] w-[6.4rem] place-items-center rounded-full border border-hairline-dark bg-panel-2 text-center">
            {done ? (
              <Check className="h-8 w-8 text-ok" strokeWidth={3} />
            ) : (
              <span className="px-3 text-[0.72rem] leading-tight font-semibold tracking-[0.06em] text-on-dark-2 uppercase">
                Hold to
                <br />
                confirm
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   Screen 4 — checked in, live presence (the dark presence card)
   ========================================================================== */

const BARS = [
  38, 52, 44, 61, 49, 73, 58, 66, 41, 55, 78, 62, 47, 69, 53, 60, 45, 72,
];

export function PresenceScreen({ active }: { active: boolean }) {
  const [secs, setSecs] = useState(3 * 3600 + 12 * 60 + 8);

  useEffect(() => {
    if (!active) return;
    const id = window.setInterval(() => setSecs((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [active]);

  const h = Math.floor(secs / 3600);
  const m = Math.floor((secs % 3600) / 60);
  const s = secs % 60;
  const nextPing = 120 - (secs % 120);

  return (
    <div className="flex h-full flex-col bg-bg">
      <StatusBar />

      <div className="flex items-center justify-between px-5">
        <div>
          <p className="text-[0.72rem] text-ink-2">Tuesday, 22 Sept</p>
          <p className="text-[1.2rem] font-bold tracking-[-0.03em]">
            Morning, Riya
          </p>
        </div>
        <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-muted text-[0.72rem] font-bold text-brand">
          RN
        </span>
      </div>

      {/* Presence card — the one solid-fill surface in the design system */}
      <div className="mx-4 mt-4 overflow-hidden rounded-md bg-panel p-4">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-ok/20 px-2.5 py-1">
            <span className="relative flex h-1.5 w-1.5">
              <span className="pulse-ring absolute inset-0 rounded-full bg-[#5FBF8F]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#5FBF8F]" />
            </span>
            <span className="text-[0.62rem] font-bold tracking-[0.1em] text-[#8FD6B0] uppercase">
              Live
            </span>
          </span>
          <span className="text-[0.66rem] text-on-dark-3">
            Head office · geofenced
          </span>
        </div>

        <p className="mt-4 text-[0.66rem] font-semibold tracking-[0.14em] text-on-dark-3 uppercase">
          On the clock
        </p>
        <p className="mt-1 text-[2.1rem] leading-none font-bold tracking-[-0.045em] text-on-dark tabular-nums">
          {h}:{String(m).padStart(2, "0")}
          <span className="text-on-dark-2">:{String(s).padStart(2, "0")}</span>
        </p>
        <p className="mt-1.5 text-[0.72rem] text-on-dark-2">
          Checked in 9:04 AM · presence photo saved
        </p>

        {/* ping activity — decorative, matching the app's own note that these
            bars are not real historical data */}
        <div className="mt-4 flex h-9 items-end gap-[3px]">
          {BARS.map((v, i) => (
            <span
              key={i}
              className="flex-1 rounded-[2px]"
              style={{
                height: `${v}%`,
                background:
                  i > BARS.length - 4
                    ? "rgba(239,108,0,.85)"
                    : "rgba(247,243,239,.2)",
              }}
            />
          ))}
        </div>

        <div className="mt-3 flex items-center justify-between border-t border-hairline-dark pt-3">
          <span className="inline-flex items-center gap-1.5 text-[0.68rem] text-on-dark-2">
            <Radio className="h-3 w-3 text-brand-soft" strokeWidth={2.5} />
            Next ping in {nextPing}s
          </span>
          <span className="inline-flex items-center gap-1 text-[0.68rem] font-semibold text-brand-soft">
            View on map <ChevronRight className="h-3 w-3" />
          </span>
        </div>
      </div>

      {/* Quick actions */}
      <div className="mt-3 grid grid-cols-2 gap-2.5 px-4">
        {[
          { label: "Apply leave", sub: "12 days left" },
          { label: "Log overtime", sub: "2h this week" },
          { label: "Field visit", sub: "Start a trip" },
          { label: "Timesheet", sub: "Sept · 18 days" },
        ].map((a) => (
          <div
            key={a.label}
            className="rounded-sm border border-hairline bg-surface p-3"
          >
            <p className="text-[0.78rem] font-semibold">{a.label}</p>
            <p className="mt-0.5 text-[0.66rem] text-ink-3">{a.sub}</p>
          </div>
        ))}
      </div>

      <div className="mt-auto px-4 pb-7">
        <div className="grid min-h-[50px] place-items-center rounded-sm border border-bad">
          <span className="text-[0.9rem] font-semibold text-bad">
            Hold to check out
          </span>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   Screen 5 — the day, closed out
   ========================================================================== */

const DAYS = [
  { d: "Tue 22", in: "9:04", out: "—", total: "3h 12m", start: 18, width: 27, live: true },
  { d: "Mon 21", in: "9:12", out: "18:40", total: "9h 28m", start: 20, width: 62 },
  { d: "Fri 18", in: "8:56", out: "18:02", total: "9h 06m", start: 16, width: 60 },
  { d: "Thu 17", in: "9:31", out: "17:44", total: "8h 13m", start: 24, width: 54 },
  { d: "Wed 16", in: "—", out: "—", total: "Casual leave", start: 0, width: 0 },
];

export function TimesheetScreen({ active }: { active: boolean }) {
  return (
    <div className="flex h-full flex-col bg-bg">
      <StatusBar />

      <div className="px-5">
        <p className="text-[1.2rem] font-bold tracking-[-0.03em]">
          Your timesheet
        </p>
        <p className="mt-0.5 text-[0.72rem] text-ink-2">
          September · grouped by day
        </p>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2 px-4">
        {[
          { k: "Days", v: "18" },
          { k: "Avg/day", v: "8h 51m" },
          { k: "Overtime", v: "6h" },
        ].map((s) => (
          <div
            key={s.k}
            className="rounded-sm border border-hairline bg-surface p-2.5 text-center"
          >
            <p className="text-[0.95rem] font-bold tabular-nums">{s.v}</p>
            <p className="mt-0.5 text-[0.6rem] tracking-[0.08em] text-ink-3 uppercase">
              {s.k}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-3 space-y-2 px-4">
        {DAYS.map((row) => (
          <div
            key={row.d}
            className="rounded-sm border border-hairline bg-surface p-3"
          >
            <div className="flex items-baseline justify-between">
              <span className="text-[0.78rem] font-semibold">{row.d}</span>
              <span
                className={`text-[0.72rem] font-semibold tabular-nums ${row.width ? "text-ink-2" : "text-warn"}`}
              >
                {row.total}
              </span>
            </div>
            {row.width > 0 ? (
              <>
                <div className="relative mt-2.5 h-1.5 rounded-full bg-surface-muted">
                  <span
                    className={`absolute inset-y-0 rounded-full ${row.live ? "bg-brand" : "bg-ink/70"}`}
                    style={{
                      left: `${row.start}%`,
                      // Today's bar grows on entry, then keeps ticking.
                      width: row.live && !active ? "0%" : `${row.width}%`,
                      transition: "width 1.4s cubic-bezier(.16,1,.3,1)",
                    }}
                  />
                </div>
                <div className="mt-1.5 flex justify-between text-[0.62rem] text-ink-3 tabular-nums">
                  <span>In {row.in}</span>
                  <span>{row.live ? "On the clock" : `Out ${row.out}`}</span>
                </div>
              </>
            ) : (
              <p className="mt-2 text-[0.62rem] text-ink-3">
                Approved by Arun M. · 14 Sept
              </p>
            )}
          </div>
        ))}
      </div>

      <div className="mt-auto px-4 pb-7">
        <p className="text-center text-[0.66rem] leading-snug text-ink-3">
          The same rows land in the admin console — no one re-types anything.
        </p>
      </div>
    </div>
  );
}
