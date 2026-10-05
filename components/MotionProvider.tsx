"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useIsoLayoutEffect } from "@/lib/useIsoLayoutEffect";

/**
 * Registers GSAP plugins once and wires the site-wide behaviours that every
 * section opts into declaratively, so section markup can stay in server
 * components:
 *
 *   data-reveal="up|fade|left|right|scale|clip|words|lines"
 *   data-reveal-delay="0.12"      seconds
 *   data-reveal-group             stagger this element's children instead
 *   data-reveal-stagger="0.06"    seconds between children
 *   data-parallax="-40"           px of travel across the element's scroll
 *
 * Everything is scoped to this component's subtree via gsap.context, so React
 * Strict Mode's double-invoke reverts the first pass cleanly.
 *
 * ---------------------------------------------------------------------------
 * Two rules here exist because breaking them silently hid a whole section, and
 * a marketing page with invisible content is worse than one with no animation.
 *
 * 1. Never `once: true`. It makes ScrollTrigger kill itself from inside the
 *    toggle callback, which can land before the tween is released.
 *    `toggleActions` gives the same play-once behaviour with nothing to race.
 *
 * 2. Never `gsap.from()` / `gsap.fromTo()` for a reveal. A `from` tween keeps
 *    re-asserting its start values (that is what `runBackwards` +
 *    `immediateRender` do), so any invalidate, refresh or teardown can leave
 *    the element parked at `opacity: 0` with no tween left alive to fix it —
 *    permanently invisible, which is exactly what happened to the persona grid.
 *    Stage with `gsap.set()` and animate forward with `gsap.to()`: a forward
 *    tween's last write is always the visible state, so the worst failure is a
 *    reveal that doesn't animate rather than content nobody can read.
 * ---------------------------------------------------------------------------
 */

const PLAY_ONCE = "play none none none";

/** Staged (hidden) state per variant. */
const FROM: Record<string, gsap.TweenVars> = {
  up: { y: 34, opacity: 0 },
  fade: { opacity: 0 },
  left: { x: -44, opacity: 0 },
  right: { x: 44, opacity: 0 },
  scale: { scale: 0.94, opacity: 0, transformOrigin: "50% 60%" },
  clip: { clipPath: "inset(0 0 100% 0)", opacity: 0, y: 12 },
};

/** Settled (visible) state per variant — the mirror of FROM. */
const TO: Record<string, gsap.TweenVars> = {
  up: { y: 0, opacity: 1 },
  fade: { opacity: 1 },
  left: { x: 0, opacity: 1 },
  right: { x: 0, opacity: 1 },
  scale: { scale: 1, opacity: 1 },
  clip: { clipPath: "inset(0 0 0% 0)", opacity: 1, y: 0 },
};

export default function MotionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);

  useIsoLayoutEffect(() => {
    /* -----------------------------------------------------------------
       Deep-link landing.

       Opening /#pricing directly does not work on its own here, for two
       compounding reasons: the browser performs its hash scroll during the
       streaming parse, while the document is still far shorter than its final
       height, so it lands in the wrong place and never re-anchors; and any
       smooth scroll still in flight is then cancelled outright by
       ScrollTrigger.refresh(), stranding the reader mid-page. So the landing
       is done once, explicitly, after layout has settled.

       `scroll` is deliberately not a signal that the reader has taken over —
       the browser's own hash scroll fires it. Real input events only.
       ----------------------------------------------------------------- */
    let readerTookOver = false;
    const takeOver = () => {
      readerTookOver = true;
    };
    const INPUT = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
    INPUT.forEach((e) =>
      window.addEventListener(e, takeOver, { passive: true, once: true }),
    );
    const dropInputListeners = () =>
      INPUT.forEach((e) => window.removeEventListener(e, takeOver));

    const moved = () =>
      readerTookOver ||
      (window as unknown as { __inzivoReaderMoved?: boolean })
        .__inzivoReaderMoved === true;

    const jumpTo = (id: string) =>
      // Instant, not smooth: a deep link should arrive, not animate the reader
      // across eight thousand pixels of page they didn't ask to see.
      document
        .getElementById(id)
        ?.scrollIntoView({ behavior: "auto", block: "start" });

    const landOnHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id || moved()) return;
      jumpTo(id);
      // One correction pass. Sections above the target can still settle by a
      // couple of hundred pixels right after landing (fonts, split lines), which
      // would otherwise leave the reader short of the section they asked for.
      window.setTimeout(() => {
        if (!moved()) jumpTo(id);
      }, 400);
    };

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches;

    // The reduced-motion media query in globals.css already forces reveal
    // targets visible; dropping the class too keeps the DOM honest for anything
    // inspecting it. Both run after hydration, so neither desyncs React.
    if (reduced) {
      document.documentElement.classList.remove("reveal-armed");
      const t = window.setTimeout(landOnHash, 120);
      return () => {
        window.clearTimeout(t);
        dropInputListeners();
      };
    }

    gsap.registerPlugin(ScrollTrigger, SplitText);

    const ctx: gsap.Context = gsap.context(() => {
      /**
       * Hand an element over from CSS staging to GSAP staging.
       *
       * Before JS runs, `html.reveal-armed [data-reveal]:not([data-revealed])`
       * is what keeps reveal targets hidden, so there's no flash of
       * un-animated content. Marking the element `data-revealed` switches that
       * rule off for it — from here on its visibility is GSAP's inline style,
       * which means the tween can safely clear its own props at the end
       * without CSS snapping the element back to hidden.
       */
      const handOver = (el: HTMLElement) => {
        el.dataset.revealed = "";
      };

      /* ---------------------------------------------------------------
         Text reveals: split into words or lines, then rise into place.
         --------------------------------------------------------------- */
      const splits: SplitText[] = [];

      gsap.utils
        .toArray<HTMLElement>("[data-reveal='words'], [data-reveal='lines']")
        .forEach((el) => {
          const byLines = el.dataset.reveal === "lines";
          const split = new SplitText(el, {
            type: byLines ? "lines" : "words",
            linesClass: "overflow-hidden [&>*]:inline-block",
            autoSplit: true,
          });
          splits.push(split);

          const pieces = byLines ? split.lines : split.words;

          // The container becomes visible; the pieces carry the animation.
          gsap.set(pieces, {
            yPercent: byLines ? 108 : 118,
            rotate: byLines ? 0 : 2.4,
            opacity: 0,
          });
          handOver(el);

          gsap.to(pieces, {
            yPercent: 0,
            rotate: 0,
            opacity: 1,
            duration: byLines ? 1 : 0.85,
            ease: "power3.out",
            stagger: byLines ? 0.085 : 0.028,
            delay: Number(el.dataset.revealDelay ?? 0),
            clearProps: "transform,opacity,willChange",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              toggleActions: PLAY_ONCE,
            },
          });
        });

      /* ---------------------------------------------------------------
         Block reveals, single elements and staggered groups.
         --------------------------------------------------------------- */
      gsap.utils
        .toArray<HTMLElement>("[data-reveal]")
        .filter((el) => {
          const v = el.dataset.reveal ?? "";
          return v !== "words" && v !== "lines";
        })
        .forEach((el) => {
          const key = el.dataset.reveal || "up";
          const from = FROM[key] ?? FROM.up;
          const to = TO[key] ?? TO.up;

          const kids = el.hasAttribute("data-reveal-group")
            ? gsap.utils.toArray<HTMLElement>(":scope > *", el)
            : [];
          const isGroup = kids.length > 1;
          const targets = isGroup ? kids : el;

          gsap.set(targets, from);
          // For a group the wrapper itself is never animated, so it hands over
          // immediately and its staged children stay hidden on their own.
          handOver(el);

          gsap.to(targets, {
            ...to,
            duration: isGroup ? 0.9 : 1,
            ease: "power3.out",
            stagger: isGroup
              ? Number(el.dataset.revealStagger ?? 0.075)
              : 0,
            delay: Number(el.dataset.revealDelay ?? 0),
            // Give the element back to CSS once it has arrived: no lingering
            // will-change on 40 nodes, and no inline transform for Tailwind's
            // hover translate to fight.
            clearProps: "transform,opacity,clipPath,willChange",
            scrollTrigger: {
              trigger: el,
              start: isGroup ? "top 85%" : "top 88%",
              toggleActions: PLAY_ONCE,
            },
          });
        });

      /* ---------------------------------------------------------------
         Parallax drift. Small amounts only — 24–60px reads as depth,
         more than that reads as a broken layout on short viewports.
         This one stays a fromTo: it's scrubbed, so it is continuously
         driven by scroll position and can't be stranded.
         --------------------------------------------------------------- */
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 0 },
          {
            y: Number(el.dataset.parallax ?? -40),
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });

      return () => splits.forEach((s) => s.revert());
    }, root);

    // Late-loading webfonts change line boxes; re-measure once they land, then
    // do the deep-link landing — in that order, since refresh() resets scroll.
    const settle = () => {
      ScrollTrigger.refresh();
      landOnHash();
    };
    if (document.fonts?.ready) document.fonts.ready.then(settle);
    else window.setTimeout(settle, 200);

    return () => {
      ctx.revert();
      dropInputListeners();
    };
  }, []);

  return <div ref={root}>{children}</div>;
}
