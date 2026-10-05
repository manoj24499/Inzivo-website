import { Camera, Check, MapPin, Navigation } from "lucide-react";

/**
 * Decorative full-page backdrop for the auth pages: a geofence "radar" with a
 * sweeping scan, pulsing rings and employees blipping in, plus status chips
 * that float up the way the product reports a check-in. Pure CSS (keyframes
 * live in globals.css) so it costs no JS, and the site-wide
 * prefers-reduced-motion rule freezes it automatically.
 */

const BLIPS = [
  { top: "24%", left: "62%", delay: "0s" },
  { top: "38%", left: "30%", delay: "0.9s" },
  { top: "66%", left: "70%", delay: "1.7s" },
  { top: "72%", left: "36%", delay: "2.6s" },
  { top: "30%", left: "46%", delay: "3.3s" },
  { top: "56%", left: "22%", delay: "4.1s" },
  { top: "50%", left: "78%", delay: "1.2s" },
];

const CHIPS = [
  { icon: MapPin, text: "Inside geofence · HQ", pos: "left-[5%] top-[22%]", delay: "0s" },
  { icon: Camera, text: "Photo verified", pos: "right-[6%] top-[30%]", delay: "3s" },
  { icon: Check, text: "Checked in · 9:02 AM", pos: "left-[8%] bottom-[22%]", delay: "6s" },
  { icon: Navigation, text: "Field visit · 3 stops", pos: "right-[7%] bottom-[20%]", delay: "9s" },
];

export default function AttendanceBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Brand glow */}
      <div className="absolute inset-0 bg-[radial-gradient(60%_55%_at_50%_45%,var(--color-brand-muted),transparent_70%)]" />

      {/* Drifting grid, faded toward the edges */}
      <div
        className="auth-grid absolute inset-0"
        style={{
          maskImage: "radial-gradient(70% 70% at 50% 45%, #000 20%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(70% 70% at 50% 45%, #000 20%, transparent 100%)",
        }}
      />

      {/* Radar */}
      <div className="absolute left-1/2 top-[46%] aspect-square w-[min(140vw,860px)] -translate-x-1/2 -translate-y-1/2">
        {/* Concentric geofence rings */}
        <div className="absolute inset-[0%] rounded-full border border-hairline-strong" />
        <div className="absolute inset-[16%] rounded-full border border-hairline-strong" />
        <div className="auth-ring-spin absolute inset-[32%] rounded-full border border-dashed border-brand/40" />
        <div className="absolute inset-[46%] rounded-full border border-brand/30" />

        {/* Sweeping scan */}
        <div
          className="radar-sweep absolute inset-0 rounded-full"
          style={{
            animationDuration: "8s",
            background:
              "conic-gradient(from 0deg, transparent 0deg, transparent 280deg, rgba(239,108,0,0.12) 350deg, rgba(239,108,0,0.32) 360deg)",
            maskImage: "radial-gradient(circle, #000 0%, #000 68%, transparent 70%)",
            WebkitMaskImage: "radial-gradient(circle, #000 0%, #000 68%, transparent 70%)",
          }}
        />

        {/* Pulse rings from the centre */}
        <div className="pulse-ring absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-brand/50" />
        <div
          className="pulse-ring absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-brand/40"
          style={{ animationDelay: "1.3s" }}
        />

        {/* Employee blips */}
        {BLIPS.map((b, i) => (
          <span
            key={i}
            className="auth-blip absolute h-2.5 w-2.5 rounded-full bg-brand shadow-[0_0_0_4px_var(--color-brand-muted)]"
            style={{ top: b.top, left: b.left, animationDelay: b.delay }}
          />
        ))}
      </div>

      {/* Floating status chips (desktop only, so they never crowd the form) */}
      {CHIPS.map(({ icon: Icon, text, pos, delay }) => (
        <div
          key={text}
          className={`auth-chip absolute ${pos} hidden items-center gap-2 rounded-full border border-hairline bg-surface/90 py-2 pl-2.5 pr-4 text-[0.8125rem] font-semibold text-ink shadow-[0_10px_30px_-12px_rgba(26,21,18,0.25)] backdrop-blur lg:flex`}
          style={{ animationDelay: delay }}
        >
          <span className="grid h-6 w-6 place-items-center rounded-full bg-brand-muted text-brand">
            <Icon className="h-3.5 w-3.5" strokeWidth={2.5} />
          </span>
          {text}
        </div>
      ))}
    </div>
  );
}
