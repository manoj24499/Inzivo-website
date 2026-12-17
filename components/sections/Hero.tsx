"use client";

import { useRef } from "react";
import gsap from "gsap";
import { Camera, MapPin, ShieldCheck } from "lucide-react";
import Logo from "../Logo";
import Button from "../ui/Button";
import PhoneFrame from "../mock/PhoneFrame";
import { PresenceScreen } from "../mock/PhoneScreens";
import { useIsoLayoutEffect } from "@/lib/useIsoLayoutEffect";

const PROOF = [
  { icon: MapPin, label: "Geofenced" },
  { icon: Camera, label: "Photo-verified" },
  { icon: ShieldCheck, label: "Server-enforced" },
];

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // The mark builds itself in via CSS keyframes; the rest of the hero
      // follows it in one sequence so the page has a clear opening beat.
      tl.from("[data-hero-eyebrow]", { y: 16, opacity: 0, duration: 0.7 }, 0.35)
        .from(
          "[data-hero-line] > span",
          { yPercent: 118, duration: 1.05, stagger: 0.075 },
          0.45,
        )
        .from("[data-hero-lede]", { y: 20, opacity: 0, duration: 0.8 }, 0.95)
        .from(
          "[data-hero-cta] > *",
          { y: 18, opacity: 0, duration: 0.7, stagger: 0.08 },
          1.1,
        )
        .from(
          "[data-hero-proof] > *",
          { y: 12, opacity: 0, duration: 0.6, stagger: 0.07 },
          1.3,
        )
        .from(
          "[data-hero-device]",
          { y: 56, opacity: 0, scale: 0.97, duration: 1.3 },
          0.7,
        )
        .from(
          "[data-hero-chip]",
          { x: -26, opacity: 0, duration: 0.8, stagger: 0.12 },
          1.35,
        );

      // Device keeps a slow float once it has landed.
      gsap.to("[data-hero-device]", {
        y: -14,
        duration: 4.2,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        delay: 2,
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      id="top"
      className="relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28"
    >
      {/* Warm bloom behind the headline, and the ruled grid the whole site sits on */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[42rem]"
        style={{
          background:
            "radial-gradient(60% 52% at 22% 8%, rgba(239,108,0,.11) 0%, rgba(251,249,247,0) 72%), radial-gradient(48% 42% at 88% 4%, rgba(239,108,0,.07) 0%, rgba(251,249,247,0) 70%)",
        }}
      />
      <div
        aria-hidden
        className="ruled pointer-events-none absolute inset-y-0 left-1/2 hidden w-full max-w-[78rem] -translate-x-1/2 opacity-35 lg:block"
      />

      <div className="shell relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          {/* ---------------------------------------------------------- copy */}
          <div>
            <div
              data-hero-eyebrow
              className="inline-flex items-center gap-2.5 rounded-full border border-hairline bg-surface/80 py-1.5 pr-4 pl-1.5 backdrop-blur"
            >
              <Logo className="h-6 w-6 shrink-0" animate small />
              <span className="text-[0.72rem] font-semibold text-ink-2">
                Attendance for teams that aren&rsquo;t all in one building
              </span>
            </div>

            <h1 className="mt-7 text-display font-bold text-ink">
              <span data-hero-line className="block overflow-hidden">
                <span className="block">Attendance</span>
              </span>
              <span data-hero-line className="block overflow-hidden">
                <span className="block">
                  that <span className="text-brand">proves</span>
                </span>
              </span>
              <span data-hero-line className="block overflow-hidden">
                <span className="block">itself.</span>
              </span>
            </h1>

            <p
              data-hero-lede
              className="mt-7 max-w-xl text-[1.0625rem] leading-relaxed text-ink-2 md:text-[1.125rem]"
            >
              A four-digit PIN, a geofence the server re-checks itself, and a
              photo taken at the moment of confirmation — on the phone your team
              already carries, with one console behind all of it. No scanner to
              buy, nothing bolted to a wall.
            </p>

            <div data-hero-cta className="mt-9 flex flex-wrap items-center gap-3">
              <Button href="#demo" variant="primary" arrow>
                Book a 20-minute demo
              </Button>
              <Button href="#how-it-works" variant="outline" magnetic={false}>
                See how it works
              </Button>
            </div>

            <ul
              data-hero-proof
              className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3"
            >
              {PROOF.map((p) => (
                <li
                  key={p.label}
                  className="flex items-center gap-2 text-[0.8125rem] font-medium text-ink-2"
                >
                  <p.icon className="h-4 w-4 text-brand" strokeWidth={2.25} />
                  {p.label}
                </li>
              ))}
              <li className="flex items-center gap-2 text-[0.8125rem] font-medium text-ink-2">
                <span className="h-4 w-px bg-hairline-strong" />
                No hardware to buy
              </li>
            </ul>
          </div>

          {/* -------------------------------------------------------- device */}
          <div className="relative flex justify-center lg:justify-end">
            <div
              aria-hidden
              className="absolute top-1/2 left-1/2 h-[26rem] w-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(239,108,0,.14) 0%, rgba(251,249,247,0) 68%)",
              }}
            />

            <div data-hero-device className="relative">
              <PhoneFrame>
                <PresenceScreen active />
              </PhoneFrame>

              {/* Floating callout chips — hidden on small screens where they
                  would sit on top of the device rather than beside it. */}
              <div
                data-hero-chip
                className="absolute top-[14%] right-full mr-5 hidden items-center gap-2.5 rounded-sm border border-hairline bg-surface/95 px-3 py-2.5 whitespace-nowrap shadow-[0_8px_24px_-8px_rgba(26,21,18,.18)] backdrop-blur xl:flex"
              >
                <span className="grid h-7 w-7 place-items-center rounded-full bg-ok-muted">
                  <MapPin className="h-3.5 w-3.5 text-ok" strokeWidth={2.75} />
                </span>
                <span>
                  <span className="block text-[0.7rem] font-semibold">
                    Inside geofence
                  </span>
                  <span className="block text-[0.6rem] text-ink-3 tabular-nums">
                    38 m from head office
                  </span>
                </span>
              </div>

              <div
                data-hero-chip
                className="absolute right-full bottom-[22%] mr-5 hidden items-center gap-2.5 rounded-sm border border-hairline bg-surface/95 px-3 py-2.5 whitespace-nowrap shadow-[0_8px_24px_-8px_rgba(26,21,18,.18)] backdrop-blur xl:flex"
              >
                <span className="grid h-7 w-7 place-items-center rounded-full bg-brand-muted">
                  <Camera className="h-3.5 w-3.5 text-brand" strokeWidth={2.75} />
                </span>
                <span>
                  <span className="block text-[0.7rem] font-semibold">
                    Photo attached
                  </span>
                  <span className="block text-[0.6rem] text-ink-3 tabular-nums">
                    Captured 9:04:11 AM
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
