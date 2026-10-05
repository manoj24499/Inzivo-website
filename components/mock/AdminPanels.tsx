"use client";

import {
  Camera,
  Check,
  ChevronDown,
  Download,
  FileSpreadsheet,
  MapPin,
  Navigation,
  Plus,
  X,
} from "lucide-react";

/* Shared chrome so every panel in the admin tab strip sits on the same grid. */
function Panel({
  title,
  action,
  children,
}: {
  title: string;
  action?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-full min-h-[21rem] flex-col bg-bg p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <h4 className="text-[0.9rem] font-bold tracking-[-0.02em]">{title}</h4>
        {action && (
          <span className="flex items-center gap-1.5 rounded-sm border border-brand px-2.5 py-1.5 text-[0.62rem] font-semibold text-brand">
            <Plus className="h-3 w-3" strokeWidth={2.75} />
            {action}
          </span>
        )}
      </div>
      {children}
    </div>
  );
}

/* ========================================================================== */

const LEAVE = [
  { name: "Sathish K.", type: "Casual", days: "24–25 Sept · 2d", bal: "6 left", state: "pending" },
  { name: "Divya Rao", type: "Sick", days: "23 Sept · 1d", bal: "9 left", state: "pending" },
  { name: "Neha Gupta", type: "Earned", days: "1–5 Oct · 5d", bal: "11 left", state: "approved" },
  { name: "Arun Mehta", type: "Comp-off", days: "19 Sept · 1d", bal: "2 left", state: "rejected" },
];

export function LeavePanel() {
  return (
    <Panel title="Leave requests" action="Add holiday">
      <div className="mt-2 flex gap-1.5">
        {["Pending 2", "Approved", "Rejected", "Holidays"].map((t, i) => (
          <span
            key={t}
            className={`rounded-full px-2.5 py-1 text-[0.6rem] font-semibold ${
              i === 0
                ? "bg-ink text-on-dark"
                : "border border-hairline text-ink-2"
            }`}
          >
            {t}
          </span>
        ))}
      </div>

      <div className="mt-3 space-y-2">
        {LEAVE.map((l) => (
          <div
            key={l.name}
            className="flex items-center gap-3 rounded-sm border border-hairline bg-surface p-3"
          >
            <span className="min-w-0 flex-1">
              <span className="flex items-baseline gap-2">
                <span className="truncate text-[0.72rem] font-semibold">
                  {l.name}
                </span>
                <span className="shrink-0 rounded-full bg-surface-muted px-1.5 py-0.5 text-[0.54rem] font-semibold text-ink-2">
                  {l.type}
                </span>
              </span>
              <span className="mt-0.5 block text-[0.6rem] text-ink-3 tabular-nums">
                {l.days} · balance {l.bal}
              </span>
            </span>

            {l.state === "pending" ? (
              <span className="flex shrink-0 gap-1.5">
                <span className="grid h-7 w-7 place-items-center rounded-sm border border-ok">
                  <Check className="h-3.5 w-3.5 text-ok" strokeWidth={3} />
                </span>
                <span className="grid h-7 w-7 place-items-center rounded-sm border border-bad">
                  <X className="h-3.5 w-3.5 text-bad" strokeWidth={3} />
                </span>
              </span>
            ) : (
              <span
                className={`shrink-0 rounded-full px-2 py-0.5 text-[0.56rem] font-bold tracking-[0.06em] uppercase ${
                  l.state === "approved"
                    ? "bg-ok-muted text-ok"
                    : "bg-bad-muted text-bad"
                }`}
              >
                {l.state}
              </span>
            )}
          </div>
        ))}
      </div>

      <p className="mt-auto pt-3 text-[0.58rem] text-ink-3">
        Approving writes the day straight onto the timesheet — the employee sees
        it in the app immediately, and it exports as leave, not absence.
      </p>
    </Panel>
  );
}

/* ========================================================================== */

const SHIFTS = [
  { name: "General", time: "9:00 – 18:00", grace: "10 min", count: 52 },
  { name: "Early", time: "6:00 – 15:00", grace: "10 min", count: 14 },
  { name: "Night", time: "22:00 – 7:00", grace: "15 min", count: 12 },
  { name: "Split", time: "8:00 – 12:00, 16:00 – 20:00", grace: "5 min", count: 6 },
];

const WEEK = ["M", "T", "W", "T", "F", "S", "S"];

export function ShiftPanel() {
  return (
    <Panel title="Shifts & rosters" action="New shift">
      <div className="mt-3 space-y-2">
        {SHIFTS.map((s, i) => (
          <div
            key={s.name}
            className="rounded-sm border border-hairline bg-surface p-3"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="min-w-0">
                <span className="block truncate text-[0.72rem] font-semibold">
                  {s.name}
                </span>
                <span className="text-[0.6rem] text-ink-3 tabular-nums">
                  {s.time} · {s.grace} grace
                </span>
              </span>
              <span className="shrink-0 rounded-full bg-brand-muted px-2 py-0.5 text-[0.56rem] font-bold text-brand tabular-nums">
                {s.count}
              </span>
            </div>
            {i === 0 && (
              <div className="mt-2.5 flex gap-1">
                {WEEK.map((d, j) => (
                  <span
                    key={j}
                    className={`grid h-5 flex-1 place-items-center rounded-[3px] text-[0.54rem] font-bold ${
                      j < 5
                        ? "bg-ink text-on-dark"
                        : "bg-surface-muted text-ink-3"
                    }`}
                  >
                    {d}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between rounded-sm border border-dashed border-hairline-strong px-3 py-2.5">
        <span className="text-[0.62rem] font-semibold">
          Assign to 38 selected employees
        </span>
        <ChevronDown className="h-3.5 w-3.5 text-ink-2" />
      </div>

      <p className="mt-auto pt-3 text-[0.58rem] text-ink-3">
        Bulk-assign a shift to a whole department at once. Late is measured
        against the assigned shift, not a single company-wide start time.
      </p>
    </Panel>
  );
}

/* ========================================================================== */

const STOPS = [
  { place: "Anna Nagar branch", at: "9:42 AM", dur: "48 min", photo: true },
  { place: "Client — Velachery", at: "11:10 AM", dur: "1h 05m", photo: true },
  { place: "Warehouse pickup", at: "1:20 PM", dur: "22 min", photo: false },
  { place: "Client — OMR", at: "3:05 PM", dur: "on site", photo: true },
];

export function FieldPanel() {
  return (
    <Panel title="Field visit trail">
      <p className="mt-1 text-[0.62rem] text-ink-3">
        Sathish K. · EMP-1019 · Anywhere · Tue 22 Sept
      </p>

      {/* trail */}
      <div className="relative mt-4 overflow-hidden rounded-sm border border-hairline-dark bg-panel p-4">
        <svg
          viewBox="0 0 300 118"
          className="h-[7rem] w-full"
          aria-hidden
          preserveAspectRatio="none"
        >
          <defs>
            <pattern
              id="trailgrid"
              width="30"
              height="30"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M30 0H0v30"
                fill="none"
                stroke="rgba(247,243,239,.07)"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="300" height="118" fill="url(#trailgrid)" />
          <path
            d="M24 96 C 66 84, 78 42, 116 40 S 176 76, 210 50 S 262 26, 278 22"
            fill="none"
            stroke="#ef6c00"
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeDasharray="4 5"
          />
          {[
            [24, 96],
            [116, 40],
            [210, 50],
            [278, 22],
          ].map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="7" fill="rgba(239,108,0,.22)" />
              <circle
                cx={x}
                cy={y}
                r="3.2"
                fill={i === 3 ? "#ef6c00" : "#F7F3EF"}
              />
            </g>
          ))}
        </svg>
        <div className="mt-2 flex items-center gap-1.5">
          <Navigation className="h-3 w-3 text-brand-soft" strokeWidth={2.5} />
          <span className="text-[0.58rem] text-on-dark-2 tabular-nums">
            28.4 km travelled · pings every 2 min while checked in
          </span>
        </div>
      </div>

      <div className="mt-3 space-y-1.5">
        {STOPS.map((s) => (
          <div
            key={s.place}
            className="flex items-center gap-2.5 rounded-sm border border-hairline bg-surface px-3 py-2"
          >
            <MapPin className="h-3.5 w-3.5 shrink-0 text-brand" strokeWidth={2.5} />
            <span className="min-w-0 flex-1 truncate text-[0.68rem] font-medium">
              {s.place}
            </span>
            <span className="shrink-0 text-[0.58rem] text-ink-3 tabular-nums">
              {s.at} · {s.dur}
            </span>
            {s.photo && (
              <Camera className="h-3 w-3 shrink-0 text-ink-3" strokeWidth={2.5} />
            )}
          </div>
        ))}
      </div>

      <p className="mt-auto pt-3 text-[0.58rem] text-ink-3">
        Distance feeds the reimbursement figure on the employee record, so
        travel claims are reconciled against the trail that produced them.
      </p>
    </Panel>
  );
}

/* ========================================================================== */

const OT = [
  { name: "Imran Shaikh", hrs: "2h 30m", night: false, reason: "Release deploy window" },
  { name: "Neha Gupta", hrs: "1h 45m", night: false, reason: "Month-end billing" },
  { name: "Sathish K.", hrs: "3h 10m", night: true, reason: "Emergency site visit" },
];

export function PayrollPanel() {
  return (
    <Panel title="Overtime & payroll export">
      <div className="mt-3 space-y-2">
        {OT.map((o) => (
          <div
            key={o.name}
            className="rounded-sm border border-hairline bg-surface p-3"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="truncate text-[0.72rem] font-semibold">
                {o.name}
              </span>
              <span className="flex shrink-0 items-center gap-1.5">
                {o.night && (
                  <span className="rounded-full bg-warn-muted px-1.5 py-0.5 text-[0.52rem] font-bold text-warn">
                    NIGHT
                  </span>
                )}
                <span className="text-[0.72rem] font-bold text-brand tabular-nums">
                  {o.hrs}
                </span>
              </span>
            </div>
            <p className="mt-1 truncate text-[0.6rem] text-ink-3">{o.reason}</p>
          </div>
        ))}
      </div>

      <div className="mt-3 rounded-sm bg-panel p-4">
        <div className="flex items-center gap-2">
          <FileSpreadsheet className="h-4 w-4 text-brand-soft" strokeWidth={2.25} />
          <span className="text-[0.72rem] font-semibold text-on-dark">
            attendance_sept_2026.csv
          </span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2.5">
          {[
            { k: "Rows", v: "1,848" },
            { k: "Employees", v: "84" },
            { k: "OT hours", v: "126" },
          ].map((s) => (
            <span key={s.k}>
              <span className="block text-[0.95rem] leading-none font-bold text-on-dark tabular-nums">
                {s.v}
              </span>
              <span className="mt-1 block text-[0.52rem] tracking-[0.1em] text-on-dark-3 uppercase">
                {s.k}
              </span>
            </span>
          ))}
        </div>
        <div className="mt-3.5 flex items-center justify-center gap-1.5 rounded-sm border border-on-dark/25 py-2">
          <Download className="h-3.5 w-3.5 text-on-dark" strokeWidth={2.5} />
          <span className="text-[0.66rem] font-semibold text-on-dark">
            Download for payroll
          </span>
        </div>
      </div>

      <p className="mt-auto pt-3 text-[0.58rem] text-ink-3">
        One row per employee per day, with approved leave and overtime already
        resolved — nothing left to reconcile by hand.
      </p>
    </Panel>
  );
}
