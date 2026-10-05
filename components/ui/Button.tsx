"use client";

import { useRef, type ReactNode } from "react";
import { ArrowRight } from "lucide-react";

type Variant = "primary" | "outline" | "onDark" | "ghost";

const base =
  "group relative inline-flex min-h-[50px] items-center justify-center gap-2 rounded-sm px-6 text-[0.9375rem] font-semibold tracking-[-0.01em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-brand disabled:opacity-50";

/*
 * The app's design system says primary actions are *outlined*, and the only
 * solid fill in the system is the dark presence panel. A marketing page still
 * needs one unmistakable primary action, so `primary` here is that permitted
 * dark fill rather than a filled orange button — on-brand and higher contrast
 * than an outline at hero scale.
 */
const variants: Record<Variant, string> = {
  primary: "bg-ink text-on-dark hover:bg-panel",
  outline:
    "border border-brand text-brand hover:bg-brand-muted",
  onDark:
    "bg-on-dark text-ink hover:bg-white",
  ghost: "text-ink hover:text-brand",
};

export default function Button({
  children,
  href,
  variant = "primary",
  arrow = false,
  magnetic = true,
  className = "",
}: {
  children: ReactNode;
  href: string;
  variant?: Variant;
  arrow?: boolean;
  magnetic?: boolean;
  className?: string;
}) {
  const el = useRef<HTMLAnchorElement>(null);

  /* A 6px pull toward the cursor. Enough to feel responsive on a trackpad,
     small enough that the hit area never drifts away from the pointer. */
  const onMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!magnetic || !el.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.current.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
    const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
    el.current.style.transform = `translate(${dx * 6}px, ${dy * 4}px)`;
  };

  const onLeave = () => {
    if (el.current) el.current.style.transform = "translate(0,0)";
  };

  return (
    <a
      ref={el}
      href={href}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`${base} ${variants[variant]} ${className}`}
      style={{ transition: "transform .35s var(--ease-out-soft), background-color .2s" }}
    >
      {children}
      {arrow && (
        <ArrowRight
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
          strokeWidth={2.25}
        />
      )}
    </a>
  );
}
