"use client";

import { useEffect, useState } from "react";
import {
  CalendarDays,
  Clock,
  Download,
  LayoutDashboard,
  LifeBuoy,
  MapPin,
  Search,
  Settings,
  Users,
} from "lucide-react";

/**
 * The /admin/dashboard screen: sidebar nav matching the app's real routes,
 * stat tiles, and the live presence table with the Live/Offline badge that the
 * real dashboard derives from each employee's last location ping.
 */

const NAV = [
  { label: "Dashboard", icon: LayoutDashboard, active: true },
  { label: "Employees", icon: Users },
  { label: "Field workers", icon: MapPin },
  { label: "Shifts", icon: Clock },
  { label: "Leave", icon: CalendarDays },
  { label: "Overtime", icon: Clock },
  { label: "Support", icon: LifeBuoy },
  { label: "Settings", icon: Settings },
];

type Row = {
  name: string;
  code: string;
  mode: "Office" | "WFH" | "Anywhere";
  inAt: string;
  ping: string;
  live: boolean;
};

const ROWS: Row[] = [
  { name: "Riya Nair", code: "EMP-1042", mode: "Office", inAt: "9:04 AM", ping: "24s ago", live: true },
  { name: "Arun Mehta", code: "EMP-1008", mode: "Anywhere", inAt: "8:41 AM", ping: "48s ago", live: true },
  { name: "Divya Rao", code: "EMP-1071", mode: "WFH", inAt: "9:22 AM", ping: "1m ago", live: true },
  { name: "Sathish K.", code: "EMP-1019", mode: "Anywhere", inAt: "7:58 AM", ping: "11m ago", live: false },
  { name: "Neha Gupta", code: "EMP-1055", mode: "Office", inAt: "9:11 AM", ping: "39s ago", live: true },
  { name: "Imran Shaikh", code: "EMP-1063", mode: "Anywhere", inAt: "8:16 AM", ping: "2m ago", live: true },
];

const MODE_TONE: Record<Row["mode"], string> = {
  Office: "bg-surface-muted text-ink-2",
  WFH: "bg-brand-muted text-brand",
  Anywhere: "bg-warn-muted text-warn",
};

export default function AdminDashboardMock({
  animate = true,
}: {
  animate?: boolean;
}) {
  const [tick, setTick] = useState(0);

  // Rotates which row flashes as "just pinged" — the small movement is what
  // makes a static screenshot read as a live console.
  useEffect(() => {
    if (!animate) return;
    const id = window.setInterval(() => setTick((t) => t + 1), 1900);
    return () => window.clearInterval(id);
  }, [animate]);

  const flashing = ROWS.filter((r) => r.live);
  const flashIndex = flashing.length ? tick % flashing.length : 0;

  return (
    <div className="flex min-h-[26rem] bg-bg text-ink">
      {/* Sidebar */}
      <aside className="hidden w-[10.5rem] shrink-0 flex-col border-r border-hairline bg-surface py-3.5 sm:flex">
        {NAV.map((item) => (
          <span
            key={item.label}
            className={`mx-2 flex items-center gap-2.5 rounded-sm px-2.5 py-2 text-[0.7rem] font-medium ${
              item.active
                ? "bg-brand-muted font-semibold text-brand"
                : "text-ink-2"
            }`}
          >
            <item.icon className="h-3.5 w-3.5 shrink-0" strokeWidth={2.25} />
            {item.label}
          </span>
        ))}
        <div className="mt-auto mx-2 rounded-sm border border-hairline p-2.5">
          <p className="text-[0.62rem] font-semibold">Qube Space</p>
          <p className="mt-0.5 text-[0.56rem] text-ink-3">Growth · 84 seats</p>
        </div>
      </aside>

      {/* Main */}
      <div className="min-w-0 flex-1 p-3.5 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-[0.95rem] font-bold tracking-[-0.02em]">
              Today · Tue 22 Sept
            </h3>
            <p className="mt-0.5 text-[0.66rem] text-ink-3">
              Live presence, refreshed every 60 seconds
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden items-center gap-1.5 rounded-sm border border-hairline bg-surface px-2.5 py-1.5 md:flex">
              <Search className="h-3 w-3 text-ink-3" />
              <span className="text-[0.62rem] text-ink-3">
                Search employees
              </span>
            </span>
            <span className="flex items-center gap-1.5 rounded-sm border border-brand px-2.5 py-1.5">
              <Download className="h-3 w-3 text-brand" strokeWidth={2.5} />
              <span className="text-[0.62rem] font-semibold text-brand">
                Export CSV
              </span>
            </span>
          </div>
        </div>

        {/* Stat tiles */}
        <div className="mt-3.5 grid grid-cols-2 gap-2.5 lg:grid-cols-4">
          {[
            { k: "Checked in", v: "71", note: "of 84", tone: "text-ok" },
            { k: "In the field", v: "12", note: "live pings", tone: "text-brand" },
            { k: "On leave", v: "4", note: "2 approved today", tone: "text-warn" },
            { k: "Not in yet", v: "9", note: "past shift start", tone: "text-bad" },
          ].map((s) => (
            <div
              key={s.k}
              className="rounded-sm border border-hairline bg-surface p-3"
            >
              <p className="text-[0.58rem] font-semibold tracking-[0.12em] text-ink-3 uppercase">
                {s.k}
              </p>
              <p
                className={`mt-1.5 text-[1.4rem] leading-none font-bold tracking-[-0.03em] tabular-nums ${s.tone}`}
              >
                {s.v}
              </p>
              <p className="mt-1 text-[0.58rem] text-ink-3">{s.note}</p>
            </div>
          ))}
        </div>

        {/* Presence table */}
        <div className="mt-3.5 overflow-hidden rounded-sm border border-hairline bg-surface">
          {/* Work mode is dropped below sm — four columns in a phone-width
              browser frame squeezes every header onto two lines. */}
          <div className="grid grid-cols-[1.6fr_0.7fr_0.9fr] gap-2 border-b border-hairline bg-surface-muted px-3 py-2 text-[0.56rem] font-semibold tracking-[0.12em] text-ink-3 uppercase sm:grid-cols-[1.6fr_0.8fr_0.7fr_0.8fr]">
            <span>Employee</span>
            <span className="hidden sm:block">Work mode</span>
            <span>In</span>
            <span className="text-right">Last ping</span>
          </div>

          {ROWS.map((row, i) => {
            const isFlashing =
              animate && row.live && flashing[flashIndex]?.code === row.code;
            return (
              <div
                key={row.code}
                className={`grid grid-cols-[1.6fr_0.7fr_0.9fr] items-center gap-2 px-3 py-2.5 transition-colors duration-500 sm:grid-cols-[1.6fr_0.8fr_0.7fr_0.8fr] ${
                  i < ROWS.length - 1 ? "border-b border-hairline" : ""
                } ${isFlashing ? "bg-brand-muted/50" : "bg-transparent"}`}
              >
                <span className="flex min-w-0 items-center gap-2">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-surface-muted text-[0.54rem] font-bold text-ink-2">
                    {row.name
                      .split(" ")
                      .map((w) => w[0])
                      .join("")}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-[0.7rem] font-semibold">
                      {row.name}
                    </span>
                    <span className="block text-[0.56rem] text-ink-3 tabular-nums">
                      {row.code}
                    </span>
                  </span>
                </span>

                <span className="hidden sm:block">
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[0.56rem] font-semibold ${MODE_TONE[row.mode]}`}
                  >
                    {row.mode}
                  </span>
                </span>

                <span className="text-[0.66rem] text-ink-2 tabular-nums">
                  {row.inAt}
                </span>

                <span className="flex items-center justify-end gap-1.5">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${row.live ? "bg-ok" : "bg-ink-3"}`}
                  />
                  <span
                    className={`text-[0.6rem] font-medium tabular-nums ${row.live ? "text-ok" : "text-ink-3"}`}
                  >
                    {row.live ? row.ping : "Offline"}
                  </span>
                </span>
              </div>
            );
          })}
        </div>

        <p className="mt-2.5 text-[0.56rem] text-ink-3">
          An employee is marked Offline once their last ping is older than three
          minutes.
        </p>
      </div>
    </div>
  );
}
