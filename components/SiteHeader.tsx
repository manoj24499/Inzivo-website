"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Wordmark } from "./Logo";

const NAV = [
  { label: "How it works", href: "/#how-it-works" },
  { label: "Features", href: "/#features" },
  { label: "Who it's for", href: "/#who-its-for" },
  { label: "Admin console", href: "/#admin" },
  { label: "Pricing", href: "/#pricing" },
  { label: "Login / Sign in", href: "/signin" },
  { label: "Privacy policy", href: "/privacy" },
];

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock the page behind the mobile sheet.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-80 transition-all duration-300 ${
        scrolled
          ? "border-b border-hairline bg-bg/80 backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <div className="shell flex h-16 items-center justify-between gap-6 md:h-[4.5rem]">
        <a
          href="/#top"
          className="flex shrink-0 items-center text-ink"
          aria-label="Trawos home"
        >
          <Wordmark className="h-7" />
        </a>

        <nav className="hidden items-center gap-0 lg:flex xl:gap-1">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative whitespace-nowrap rounded-sm px-2 py-2 text-[13px] font-medium text-ink-2 transition-colors hover:text-ink xl:px-3 xl:text-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <a
            href="/signin"
            className="whitespace-nowrap rounded-sm px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:text-brand"
          >
            Sign in
          </a>
          <a
            href="/#demo"
            className="whitespace-nowrap rounded-sm bg-ink px-4 py-2.5 text-sm font-semibold text-on-dark transition-colors hover:bg-panel"
          >
            Book a demo
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="-mr-2 grid h-11 w-11 place-items-center rounded-sm text-ink md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile sheet */}
      <div
        className={`overflow-hidden border-t border-hairline bg-bg md:hidden ${
          open ? "max-h-[32rem]" : "max-h-0 border-t-transparent"
        }`}
        style={{ transition: "max-height .45s var(--ease-out-soft)" }}
      >
        <nav className="shell flex flex-col py-4">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="border-b border-hairline py-3.5 text-[1.0625rem] font-medium text-ink last:border-0"
            >
              {item.label}
            </a>
          ))}
          <a
            href="/signin"
            onClick={() => setOpen(false)}
            className="border-b border-hairline py-3.5 text-[1.0625rem] font-medium text-ink"
          >
            Sign in
          </a>
          <a
            href="/#demo"
            onClick={() => setOpen(false)}
            className="mt-4 grid min-h-[50px] place-items-center rounded-sm bg-ink text-[0.9375rem] font-semibold text-on-dark"
          >
            Book a demo
          </a>
        </nav>
      </div>
    </header>
  );
}
