"use client";

import { useEffect, useRef } from "react";

/**
 * Hairline read-progress bar pinned to the top of the viewport. Driven by
 * rAF-throttled scroll rather than GSAP so it stays alive even if the motion
 * bundle bails out.
 */
export default function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const el = bar.current;
      if (!el) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? window.scrollY / max : 0;
      el.style.transform = `scaleX(${Math.min(1, Math.max(0, ratio))})`;
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      aria-hidden
      className="fixed inset-x-0 top-0 z-90 h-0.5 bg-transparent"
    >
      <div
        ref={bar}
        className="h-full origin-left scale-x-0 bg-brand"
        style={{ willChange: "transform" }}
      />
    </div>
  );
}
