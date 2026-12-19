import type { Metadata } from "next";
import {
  ArrowRight,
  Camera,
  CircleCheck,
  KeyRound,
  MapPin,
  Radar,
  ShieldCheck,
  User,
} from "lucide-react";
import { APP_URL } from "@/lib/links";

/* The attendance portal's entry page, moved here from the portal app's home page (19 Dec 2026) so trawos.com can
   serve this marketing site. Same text, same two sign-in routes; the buttons go to the portal app (APP_URL), where
   the actual login screens live. CSS-only motion: po-* classes in app/globals.css. */

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to the Trawos attendance portal as an employee or an admin.",
};

const FEATURES = [
  { icon: Camera, label: "Presence photo" },
  { icon: MapPin, label: "Geofence check" },
  { icon: Radar, label: "Live location" },
];

const STEPS = [
  {
    icon: KeyRound,
    title: "Sign in",
    body: "Employees sign in with their organization code, employee ID and PIN.",
  },
  {
    icon: Camera,
    title: "Photo and place verified",
    body: "A quick presence photo and a geofence check confirm you are on site.",
  },
  {
    icon: CircleCheck,
    title: "You're checked in",
    body: "Your time is logged straight away and shows up for your admin.",
  },
];

const CHECKS = [
  { icon: MapPin, label: "Inside geofence" },
  { icon: Radar, label: "Live location on" },
  { icon: ShieldCheck, label: "Photo verified" },
];

const CORNERS = [
  "left-3 top-3 border-l-[1.5px] border-t-[1.5px] rounded-tl-md",
  "right-3 top-3 border-r-[1.5px] border-t-[1.5px] rounded-tr-md",
  "bottom-3 left-3 border-b-[1.5px] border-l-[1.5px] rounded-bl-md",
  "bottom-3 right-3 border-b-[1.5px] border-r-[1.5px] rounded-br-md",
];

export default function SignInPage() {
  return (
    <div className="relative overflow-x-hidden bg-bg pt-16 text-ink md:pt-[4.5rem]">
      <div className="po-dots pointer-events-none absolute inset-0" aria-hidden />

      {/* Hero */}
      <section className="shell relative z-10 grid min-h-[calc(100dvh-4.5rem)] grid-cols-1 items-center gap-14 pb-16 pt-12 md:pt-16 lg:grid-cols-[1.12fr_0.88fr] lg:gap-10 lg:pt-10">
        <div className="flex flex-col">
          <p className="po-rise flex items-center gap-3 font-mono text-[11.5px] font-medium uppercase tracking-[0.22em] text-brand-dark">
            <span className="h-px w-8 bg-brand" />
            Attendance portal
          </p>

          <h1
            className="po-rise mt-7 text-[clamp(52px,min(8.6vw,12.5vh),108px)] font-semibold leading-[0.9] tracking-[-0.055em]"
            style={{ animationDelay: "80ms" }}
          >
            Check in.
            <br />
            <span className="text-ink/35">Check out.</span>
            <br />
            <span className="relative inline-block text-brand">
              That&apos;s it.
              <span className="po-underline absolute -bottom-1 left-[0.04em] h-[0.07em] w-[calc(100%-0.12em)] origin-left rounded-full bg-brand/25" aria-hidden />
            </span>
          </h1>

          <p
            className="po-rise mt-8 max-w-[44ch] text-[16px] leading-[1.65] text-ink-2 sm:text-[18px]"
            style={{ animationDelay: "160ms" }}
          >
            Presence photo, geofence and live location for the whole
            organisation. Sign in to check in and out.
          </p>

          <div className="po-rise mt-10 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "240ms" }}>
            <a
              href={`${APP_URL}/login/employee`}
              className="group relative inline-flex h-14 items-center gap-3 rounded-[14px] bg-ink pl-5 pr-2 text-[15px] font-medium text-on-dark shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_18px_36px_-18px_rgba(26,21,18,0.75)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_24px_44px_-18px_rgba(239,108,0,0.55)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
            >
              <User className="h-[18px] w-[18px] text-on-dark-2" strokeWidth={1.8} />
              Employee login
              <span className="ml-3 grid h-10 w-10 place-items-center rounded-[10px] bg-brand transition-colors duration-300 group-hover:bg-[#ff7a1a]">
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </span>
            </a>
            <a
              href={`${APP_URL}/login/admin`}
              className="group inline-flex h-14 items-center gap-3 rounded-[14px] border border-hairline-strong bg-surface/70 px-5 text-[15px] font-medium text-ink backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-ink/30 hover:bg-surface active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
            >
              <ShieldCheck className="h-[18px] w-[18px] text-ink-2 transition-colors duration-300 group-hover:text-brand" strokeWidth={1.8} />
              Admin login
            </a>
          </div>

          <ul
            className="po-rise mt-12 grid max-w-[520px] grid-cols-1 border-t border-hairline pt-5 sm:grid-cols-3"
            style={{ animationDelay: "320ms" }}
          >
            {FEATURES.map(({ icon: Icon, label }, i) => (
              <li
                key={label}
                className={`group flex items-center gap-2.5 py-1.5 font-mono text-[12.5px] text-ink-2 sm:py-0 ${i > 0 ? "sm:border-l sm:border-hairline sm:pl-5" : ""}`}
              >
                <Icon className="h-4 w-4 text-brand transition-transform duration-300 group-hover:-translate-y-0.5" strokeWidth={1.8} />
                <span className="transition-colors duration-300 group-hover:text-ink">{label}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Decorative product picture (sample data, not live) */}
        <div className="po-rise relative mx-auto w-full max-w-[440px]" style={{ animationDelay: "200ms" }} aria-hidden>
          <div className="pointer-events-none absolute left-1/2 top-[42%] h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(239,108,0,0.16),transparent_62%)]" />
          <svg className="pointer-events-none absolute left-1/2 top-[42%] h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 text-ink/[0.07]" viewBox="0 0 600 600" fill="none">
            <circle cx="300" cy="300" r="170" stroke="currentColor" />
            <circle cx="300" cy="300" r="230" stroke="currentColor" strokeDasharray="2 6" />
            <circle cx="300" cy="300" r="292" stroke="currentColor" />
          </svg>

          <div className="relative overflow-hidden rounded-[22px] border border-white/10 bg-[#111214] p-4 text-white shadow-[0_50px_100px_-40px_rgba(17,18,20,0.7),0_0_0_1px_rgba(17,18,20,0.9)] sm:p-5">
            <div className="flex items-center justify-between px-1 pb-4 text-[12.5px]">
              <span className="font-medium text-white/90">Check-in</span>
              <span className="inline-flex items-center gap-2 font-mono text-[11.5px] text-emerald-300">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400/70" />
                  <span className="relative h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </span>
                Ready
              </span>
            </div>

            <div className="po-viewfinder relative flex h-[clamp(170px,25vh,220px)] items-center justify-center overflow-hidden rounded-[14px] border border-white/[0.06] bg-[#17181c]">
              {CORNERS.map((c) => (
                <span key={c} className={`absolute h-5 w-5 border-brand/80 ${c}`} />
              ))}
              <div className="relative grid h-[118px] w-[118px] place-items-center">
                <span className="po-spin absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,transparent_0deg,rgba(239,108,0,0.95)_90deg,transparent_160deg)] [mask:radial-gradient(farthest-side,transparent_calc(100%-2px),#000_calc(100%-2px))]" />
                <span className="absolute inset-[10px] rounded-full border border-white/10" />
                <User className="h-11 w-11 text-white/80" strokeWidth={1.4} />
              </div>
              <div className="po-scan absolute left-6 right-6 h-px bg-gradient-to-r from-transparent via-brand to-transparent shadow-[0_0_16px_2px_rgba(239,108,0,0.45)]" />
            </div>

            <div className="flex justify-center gap-3 py-4">
              {[0, 1, 2, 3].map((i) => (
                <span key={i} className="po-dot h-2.5 w-2.5 rounded-full border-[1.5px] border-white/25" />
              ))}
            </div>

            <ul className="divide-y divide-white/[0.06] rounded-[14px] border border-white/[0.06] bg-white/[0.02]">
              {CHECKS.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-3 px-3.5 py-2.5 text-[13px] text-white/80">
                  <Icon className="h-4 w-4 text-brand" strokeWidth={1.8} />
                  {label}
                  <CircleCheck className="ml-auto h-4 w-4 text-emerald-400/90" strokeWidth={1.8} />
                </li>
              ))}
            </ul>

            <div className="po-result mt-3 flex items-center gap-3 rounded-[14px] bg-emerald-400/10 px-3.5 py-3 text-emerald-300">
              <CircleCheck className="h-6 w-6 shrink-0" strokeWidth={1.8} />
              <div className="leading-tight">
                <p className="text-[14px] font-semibold text-emerald-200">Checked in</p>
                <p className="mt-0.5 font-mono text-[11.5px] text-emerald-300/80">9:02 AM · Inside office</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Steps: one connected timeline */}
      <section className="relative z-10 border-y border-hairline bg-surface/60 backdrop-blur-[2px]">
        <ol className="po-rise shell relative grid grid-cols-1 md:grid-cols-3" style={{ animationDelay: "380ms" }}>
          <span className="pointer-events-none absolute bottom-10 left-[calc(1rem+11.5px)] top-10 w-px bg-ink/[0.08] sm:left-[calc(2rem+11.5px)] md:bottom-auto md:right-10 xl:left-[calc(2.5rem+11.5px)] md:top-[51px] md:h-px md:w-auto" aria-hidden>
            <span className="po-track absolute inset-0 origin-top bg-brand md:origin-left" />
          </span>
          {STEPS.map(({ icon: Icon, title, body }, i) => (
            <li key={title} className="group relative flex gap-5 py-7 md:flex-col md:gap-0 md:py-10 md:pr-10">
              <span className="relative z-10 grid h-6 w-6 shrink-0 place-items-center md:mb-7">
                <span className="absolute inset-0 rounded-full bg-bg ring-1 ring-ink/10 transition-all duration-300 group-hover:ring-brand/60" />
                <span className="relative h-2 w-2 rounded-full bg-brand" />
              </span>
              <div>
                <p className="flex items-center gap-2 font-mono text-[11.5px] font-medium uppercase tracking-[0.2em] text-brand-dark">
                  Step {i + 1}
                  <Icon className="h-3.5 w-3.5 text-ink/35 transition-colors duration-300 group-hover:text-brand" strokeWidth={1.8} />
                </p>
                <p className="mt-3 text-[21px] font-semibold tracking-[-0.025em] text-ink">{title}</p>
                <p className="mt-2 max-w-[34ch] text-[14.5px] leading-[1.65] text-ink-2">{body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
