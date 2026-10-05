"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import { FAQ } from "@/lib/content";
import { PRICING_FAQ } from "@/lib/pricing";

const ALL = [...FAQ, ...PRICING_FAQ];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="scroll-mt-24 border-b border-hairline bg-surface-muted py-20 md:py-28"
    >
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:h-fit">
            <SectionHeading
              eyebrow="Questions"
              title="The things buyers actually ask"
              lede="Including the two answers that aren't flattering — we'd rather you hear them now than in month two."
            />
          </div>

          <div data-reveal="up" className="border-t border-hairline">
            {ALL.map((item, i) => {
              const isOpen = open === i;
              return (
                <div key={item.q} className="border-b border-hairline">
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      className="group flex w-full items-start gap-4 py-5 text-left"
                    >
                      <span
                        className={`flex-1 text-[1rem] leading-snug font-semibold tracking-[-0.015em] transition-colors duration-200 md:text-[1.0625rem] ${
                          isOpen
                            ? "text-brand"
                            : "text-ink group-hover:text-brand"
                        }`}
                      >
                        {item.q}
                      </span>
                      <Plus
                        className={`mt-0.5 h-4 w-4 shrink-0 transition-transform duration-400 ${
                          isOpen ? "rotate-45 text-brand" : "text-ink-3"
                        }`}
                        strokeWidth={2.5}
                      />
                    </button>
                  </h3>
                  <div
                    className="grid overflow-hidden"
                    style={{
                      gridTemplateRows: isOpen ? "1fr" : "0fr",
                      transition: "grid-template-rows .45s var(--ease-out-soft)",
                    }}
                  >
                    <div className="min-h-0">
                      <p className="pr-8 pb-5 text-[0.9375rem] leading-relaxed text-ink-2">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
