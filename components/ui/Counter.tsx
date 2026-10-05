"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useIsoLayoutEffect } from "@/lib/useIsoLayoutEffect";

/** Counts up once, when it scrolls into view. */
export default function Counter({
  to,
  suffix = "",
  className = "",
}: {
  to: number;
  suffix?: string;
  className?: string;
}) {
  const el = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(to);

  useIsoLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const obj = { v: 0 };
      setDisplay(0);
      gsap.to(obj, {
        v: to,
        duration: 1.5,
        ease: "power2.out",
        onUpdate: () => setDisplay(Math.round(obj.v)),
        // "play none none none" rather than `once: true` — see the note in
        // MotionProvider on why `once` can strand a tween in its from-state.
        scrollTrigger: {
          trigger: el.current,
          start: "top 90%",
          toggleActions: "play none none none",
        },
      });
    }, el);

    return () => ctx.revert();
  }, [to]);

  return (
    <span ref={el} className={`tabular-nums ${className}`}>
      {display}
      {suffix}
    </span>
  );
}
