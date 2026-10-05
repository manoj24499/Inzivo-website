import { ArrowUpRight } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import { PERSONAS } from "@/lib/content";

export default function WhoItsFor() {
  return (
    <section
      id="who-its-for"
      className="relative scroll-mt-24 border-b border-hairline py-20 md:py-28"
    >
      <div className="shell">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Who it's for"
            title="Three work modes, one register"
            lede="Every employee is set to Office, Work-from-home or Anywhere, and that single setting decides how they're verified. You don't run three systems to cover three kinds of worker."
          />

          <div
            data-reveal="up"
            data-reveal-delay="0.15"
            className="shrink-0 rounded-md border border-hairline bg-surface p-5 lg:max-w-[15rem]"
          >
            <p className="text-[2rem] leading-none font-bold tracking-[-0.04em] text-brand">
              3
            </p>
            <p className="mt-2 text-[0.8125rem] leading-snug text-ink-2">
              work modes, switchable per employee at any time, with no app
              update needed
            </p>
          </div>
        </div>

        <div
          data-reveal
          data-reveal-group
          data-reveal-stagger="0.07"
          className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3"
        >
          {PERSONAS.map((p) => (
            <article
              key={p.title}
              className="group relative flex flex-col overflow-hidden rounded-md border border-hairline bg-surface p-6 transition-all duration-400 hover:-translate-y-1 hover:border-hairline-strong hover:shadow-[0_2px_4px_rgba(26,21,18,.04),0_22px_44px_-20px_rgba(26,21,18,.2)]"
            >
              {/* Orange corner wash on hover */}
              <span
                aria-hidden
                className="pointer-events-none absolute -top-16 -right-16 h-32 w-32 rounded-full bg-brand/0 blur-2xl transition-colors duration-500 group-hover:bg-brand/20"
              />

              <div className="flex items-start justify-between gap-3">
                <span className="rounded-full bg-brand-muted px-2.5 py-1 text-[0.625rem] font-bold tracking-[0.1em] text-brand uppercase">
                  {p.mode}
                </span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-ink-3 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
                  strokeWidth={2.25}
                />
              </div>

              <h3 className="mt-5 text-[1.125rem] font-bold tracking-[-0.025em]">
                {p.title}
              </h3>
              <p className="mt-3 flex-1 text-[0.9375rem] leading-relaxed text-ink-2">
                {p.body}
              </p>

              <p className="mt-5 border-t border-hairline pt-4 text-[0.75rem] font-medium text-ink-3">
                {p.detail}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
