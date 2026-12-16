"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import BrowserFrame from "../mock/BrowserFrame";
import AdminDashboardMock from "../mock/AdminDashboardMock";
import {
  FieldPanel,
  LeavePanel,
  PayrollPanel,
  ShiftPanel,
} from "../mock/AdminPanels";
import { ADMIN_EXTRAS, ADMIN_TABS } from "@/lib/content";

const URLS: Record<string, string> = {
  presence: "app.trawos.com/admin/dashboard",
  leave: "app.trawos.com/admin/leave",
  shifts: "app.trawos.com/admin/shifts",
  field: "app.trawos.com/admin/field-workers",
  payroll: "app.trawos.com/admin/overtime",
};

export default function AdminConsole() {
  const [tab, setTab] = useState(0);
  const active = ADMIN_TABS[tab];

  const panels = [
    <AdminDashboardMock key="presence" />,
    <LeavePanel key="leave" />,
    <ShiftPanel key="shifts" />,
    <FieldPanel key="field" />,
    <PayrollPanel key="payroll" />,
  ];

  return (
    <section
      id="admin"
      className="relative scroll-mt-24 border-b border-hairline bg-surface-muted py-20 md:py-28"
    >
      <div className="shell">
        <SectionHeading
          eyebrow="Admin console"
          title="Everything an admin touches, in one place"
          lede="Attendance is the easy half. The console is where the rest of it lives — the register, the rosters, the approvals, the field trails, and the export that ends your month-end."
        />

        {/* Tab strip */}
        <div
          data-reveal="fade"
          className="mt-12 -mx-4 overflow-x-auto px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <div
            role="tablist"
            aria-label="Admin console features"
            className="flex w-max gap-1.5 rounded-sm border border-hairline bg-surface p-1.5"
          >
            {ADMIN_TABS.map((t, i) => (
              <button
                key={t.id}
                role="tab"
                type="button"
                aria-selected={tab === i}
                onClick={() => setTab(i)}
                className={`rounded-[6px] px-4 py-2.5 text-[0.8125rem] font-semibold whitespace-nowrap transition-colors duration-200 ${
                  tab === i
                    ? "bg-ink text-on-dark"
                    : "text-ink-2 hover:text-ink"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Panel + copy */}
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-12">
          <div data-reveal="up" className="min-w-0">
            <BrowserFrame url={URLS[active.id]}>
              {/* Keyed so the panel animates on every tab change */}
              <div key={active.id} className="animate-panel">
                {panels[tab]}
              </div>
            </BrowserFrame>
          </div>

          <div key={active.id} className="animate-panel">
            <h3 className="text-h2 font-bold tracking-[-0.028em] text-balance">
              {active.heading}
            </h3>
            <p className="mt-5 text-[1.0625rem] leading-relaxed text-ink-2">
              {active.body}
            </p>
            <ul className="mt-7 space-y-3.5 border-t border-hairline pt-7">
              {active.bullets.map((b) => (
                <li key={b} className="flex gap-3">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-muted">
                    <Check className="h-3 w-3 text-brand" strokeWidth={3.25} />
                  </span>
                  <span className="text-[0.9375rem] leading-snug text-ink-2">
                    {b}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Everything else */}
        <div className="mt-20">
          <h3
            data-reveal="words"
            className="max-w-2xl text-[1.5rem] font-bold tracking-[-0.03em] md:text-[1.75rem]"
          >
            And the housekeeping that usually lives in a spreadsheet
          </h3>

          <div
            data-reveal
            data-reveal-group
            data-reveal-stagger="0.06"
            className="mt-8 grid gap-px overflow-hidden rounded-md border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-3"
          >
            {ADMIN_EXTRAS.map((f, i) => (
              <div key={f.title} className="bg-surface p-6">
                <span className="text-[0.7rem] font-bold text-brand tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h4 className="mt-3 text-[1rem] font-bold tracking-[-0.02em]">
                  {f.title}
                </h4>
                <p className="mt-2.5 text-[0.875rem] leading-relaxed text-ink-2">
                  {f.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
