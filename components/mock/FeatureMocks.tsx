"use client";

import { useEffect, useState } from "react";
import { IndianRupee, MapPin, Navigation, Plus, Minus } from "lucide-react";

/* ==========================================================================
   Geofence setup — /admin/office-location.
   An abstract street grid with a draggable radius, rather than real map
   tiles: the point being made is "you drag a circle", not "here is Chennai".
   ========================================================================== */

const RADII = [80, 120, 150, 200];

export function GeofenceMapMock() {
  const [step, setStep] = useState(2);

  // Ease the radius between preset values so the control reads as live.
  useEffect(() => {
    const id = window.setInterval(
      () => setStep((s) => (s + 1) % RADII.length),
      2600,
    );
    return () => window.clearInterval(id);
  }, []);

  const metres = RADII[step];
  // Sized against the frame's HEIGHT, not its width: the frame is 16:9, so a
  // width-based circle overflows top and bottom long before it looks large.
  // 150 m reads as 62% of the height; the rest scales from that.
  const pct = (metres / 150) * 62;

  return (
    <div className="overflow-hidden rounded-md border border-hairline bg-surface">
      <div className="relative aspect-[16/9] bg-[#EFEAE4]">
        {/* Street grid */}
        <svg
          viewBox="0 0 320 180"
          className="absolute inset-0 h-full w-full"
          aria-hidden
          preserveAspectRatio="xMidYMid slice"
        >
          <rect width="320" height="180" fill="#EFEAE4" />
          {/* blocks */}
          {[
            [12, 14, 84, 52],
            [118, 14, 96, 52],
            [236, 14, 72, 52],
            [12, 88, 84, 78],
            [118, 88, 96, 78],
            [236, 88, 72, 78],
          ].map(([x, y, w, h], i) => (
            <rect
              key={i}
              x={x}
              y={y}
              width={w}
              height={h}
              rx="3"
              fill="#E4DDD4"
            />
          ))}
          {/* roads */}
          <g stroke="#F7F4F0" strokeWidth="9" strokeLinecap="round">
            <line x1="0" y1="78" x2="320" y2="78" />
            <line x1="107" y1="0" x2="107" y2="180" />
            <line x1="225" y1="0" x2="225" y2="180" />
          </g>
          <g stroke="#D9D0C6" strokeWidth="1" strokeDasharray="4 5">
            <line x1="0" y1="78" x2="320" y2="78" />
            <line x1="107" y1="0" x2="107" y2="180" />
          </g>
        </svg>

        {/* Geofence circle */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-brand bg-brand/12"
          style={{
            height: `${pct}%`,
            aspectRatio: "1",
            transition: "height .9s cubic-bezier(.16,1,.3,1)",
          }}
        >
          {/* drag handle on the rim */}
          <span className="absolute top-1/2 -right-1.5 h-3 w-3 -translate-y-1/2 rounded-full border-2 border-brand bg-white shadow-sm" />
        </div>

        {/* Office pin */}
        <div className="absolute top-1/2 left-1/2 grid h-8 w-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-brand shadow-md">
          <MapPin className="h-4 w-4 text-white" strokeWidth={2.5} />
        </div>

        {/* Zoom control */}
        <div className="absolute top-3 right-3 overflow-hidden rounded-sm border border-hairline bg-surface">
          <span className="grid h-6 w-6 place-items-center border-b border-hairline">
            <Plus className="h-3 w-3 text-ink-2" strokeWidth={2.5} />
          </span>
          <span className="grid h-6 w-6 place-items-center">
            <Minus className="h-3 w-3 text-ink-2" strokeWidth={2.5} />
          </span>
        </div>

        {/* Radius readout */}
        <div className="absolute bottom-3 left-3 rounded-sm border border-hairline bg-surface/95 px-2.5 py-1.5 backdrop-blur">
          <span className="text-[0.58rem] tracking-[0.1em] text-ink-3 uppercase">
            Radius
          </span>
          <span className="ml-2 text-[0.8rem] font-bold text-brand tabular-nums">
            {metres} m
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-hairline px-3.5 py-2.5">
        <span className="text-[0.66rem] font-semibold">Head office</span>
        <span className="text-[0.6rem] text-ink-3 tabular-nums">
          13.0827° N, 80.2707° E
        </span>
        <span className="ml-auto rounded-full bg-ok-muted px-2 py-0.5 text-[0.56rem] font-semibold text-ok">
          71 inside now
        </span>
      </div>
    </div>
  );
}

/* ==========================================================================
   Travel reimbursement — distance off the real trail becomes the figure.
   ========================================================================== */

const LEGS = [
  { from: "Head office", to: "Anna Nagar branch", km: 7.2 },
  { from: "Anna Nagar branch", to: "Client — Velachery", km: 11.6 },
  { from: "Client — Velachery", to: "Warehouse", km: 5.1 },
  { from: "Warehouse", to: "Client — OMR", km: 4.5 },
];

const RATE = 12;

export function ReimbursementMock() {
  const total = LEGS.reduce((n, l) => n + l.km, 0);
  const amount = Math.round(total * RATE);

  return (
    <div className="overflow-hidden rounded-md border border-hairline bg-surface">
      <div className="flex items-center justify-between border-b border-hairline px-3.5 py-2.5">
        <span className="text-[0.66rem] font-semibold">
          Sathish K. · Tue 22 Sept
        </span>
        <span className="flex items-center gap-1.5 rounded-full bg-warn-muted px-2 py-0.5">
          <span className="h-1.5 w-1.5 rounded-full bg-warn" />
          <span className="text-[0.56rem] font-semibold text-warn">
            Awaiting approval
          </span>
        </span>
      </div>

      {/* Legs, read off the trail */}
      <div className="px-3.5 py-3">
        {LEGS.map((l, i) => (
          <div key={i} className="flex items-center gap-2.5 py-1.5">
            <span className="flex flex-col items-center self-stretch">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
              {i < LEGS.length - 1 && (
                <span className="my-0.5 w-px flex-1 bg-hairline-strong" />
              )}
            </span>
            <span className="min-w-0 flex-1 truncate text-[0.66rem] text-ink-2">
              {l.to}
            </span>
            <span className="shrink-0 text-[0.62rem] font-semibold text-ink tabular-nums">
              {l.km.toFixed(1)} km
            </span>
          </div>
        ))}
      </div>

      {/* The sum */}
      <div className="border-t border-hairline bg-surface-muted px-3.5 py-3">
        <div className="flex items-center justify-between text-[0.66rem]">
          <span className="flex items-center gap-1.5 text-ink-2">
            <Navigation className="h-3 w-3 text-brand" strokeWidth={2.5} />
            Distance from trail
          </span>
          <span className="font-semibold tabular-nums">
            {total.toFixed(1)} km
          </span>
        </div>
        <div className="mt-1.5 flex items-center justify-between text-[0.66rem]">
          <span className="text-ink-2">Rate</span>
          <span className="font-semibold tabular-nums">₹{RATE}.00 / km</span>
        </div>
        <div className="mt-2.5 flex items-center justify-between border-t border-hairline pt-2.5">
          <span className="text-[0.66rem] font-semibold">Reimbursement</span>
          <span className="flex items-center text-[1.05rem] font-bold text-brand tabular-nums">
            <IndianRupee className="h-3.5 w-3.5" strokeWidth={2.75} />
            {amount}
          </span>
        </div>
      </div>
    </div>
  );
}
