import type { ReactNode } from "react";

/**
 * Device shell for the mobile-app mockups. Two nested rings (titanium edge +
 * black bezel) plus a long soft shadow — the frame has to read as hardware or
 * the screen inside it reads as a website.
 */
export default function PhoneFrame({
  children,
  width = "19rem",
  className = "",
}: {
  children: ReactNode;
  /** Any CSS length. Pass a vh-aware value when the frame has to stay inside
   *  a sticky column — a 19.5:9 device is 2.17× as tall as it is wide. */
  width?: string;
  className?: string;
}) {
  return (
    <div
      className={`relative aspect-[9/19.5] shrink-0 ${className}`}
      style={{
        width,
        maxWidth: "100%",
        filter:
          "drop-shadow(0 2px 4px rgba(26,21,18,.10)) drop-shadow(0 28px 56px rgba(26,21,18,.18))",
      }}
    >
      {/* Titanium edge */}
      <div
        className="absolute inset-0 rounded-[2.75rem] p-[3px]"
        style={{
          background:
            "linear-gradient(150deg,#6b6157 0%,#3a332d 22%,#8b8076 48%,#2f2a25 72%,#5d554c 100%)",
        }}
      >
        {/* Bezel */}
        <div className="h-full w-full overflow-hidden rounded-[2.6rem] bg-[#0b0a09] p-[9px]">
          {/* Screen */}
          <div className="relative h-full w-full overflow-hidden rounded-[2.05rem] bg-bg">
            {children}
          </div>
        </div>
      </div>

      {/* Dynamic-island cutout */}
      <div className="pointer-events-none absolute top-[1.15rem] left-1/2 z-30 h-[1.45rem] w-[5.4rem] -translate-x-1/2 rounded-full bg-[#0b0a09]" />

      {/* Side buttons */}
      <div className="absolute top-[7.5rem] -left-[2px] h-11 w-[3px] rounded-l-sm bg-[#3a332d]" />
      <div className="absolute top-[10.5rem] -left-[2px] h-16 w-[3px] rounded-l-sm bg-[#3a332d]" />
      <div className="absolute top-[9.5rem] -right-[2px] h-20 w-[3px] rounded-r-sm bg-[#3a332d]" />
    </div>
  );
}

/** iOS-style status bar, so the screen mockups don't float without context. */
export function StatusBar({
  dark = false,
  time = "9:04",
}: {
  dark?: boolean;
  time?: string;
}) {
  const tone = dark ? "text-on-dark" : "text-ink";
  return (
    <div
      className={`relative z-20 flex h-[3.1rem] items-end justify-between px-6 pb-1.5 text-[0.7rem] font-semibold ${tone}`}
    >
      <span className="tabular-nums">{time}</span>
      <span className="flex items-center gap-1.5" aria-hidden>
        {/* signal */}
        <svg width="17" height="11" viewBox="0 0 17 11" fill="currentColor">
          <rect x="0" y="7.5" width="3" height="3.5" rx="1" />
          <rect x="4.6" y="5.2" width="3" height="5.8" rx="1" />
          <rect x="9.2" y="2.6" width="3" height="8.4" rx="1" />
          <rect x="13.8" y="0" width="3" height="11" rx="1" />
        </svg>
        {/* wifi */}
        <svg width="15" height="11" viewBox="0 0 15 11" fill="currentColor">
          <path d="M7.5 10.6 5.3 8.1a3.3 3.3 0 0 1 4.4 0L7.5 10.6Z" />
          <path
            d="M2.6 5.3a7.4 7.4 0 0 1 9.8 0"
            stroke="currentColor"
            strokeWidth="1.7"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M4.6 7.4a4.6 4.6 0 0 1 5.8 0"
            stroke="currentColor"
            strokeWidth="1.7"
            fill="none"
            strokeLinecap="round"
          />
        </svg>
        {/* battery */}
        <span className="flex items-center gap-[2px]">
          <span
            className={`relative h-[11px] w-[22px] rounded-[3.5px] border ${dark ? "border-on-dark-2" : "border-ink-3"}`}
          >
            <span
              className="absolute inset-[1.5px] w-[13px] rounded-[2px]"
              style={{ background: "currentColor" }}
            />
          </span>
          <span
            className={`h-[4px] w-[1.5px] rounded-r-sm ${dark ? "bg-on-dark-2" : "bg-ink-3"}`}
          />
        </span>
      </span>
    </div>
  );
}
