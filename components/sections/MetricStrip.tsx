import { INDUSTRIES, METRICS } from "@/lib/content";
import Counter from "../ui/Counter";

export default function MetricStrip() {
  return (
    <section className="border-y border-hairline bg-surface">
      {/* Industries marquee — two copies of the list so the loop is seamless */}
      <div className="relative overflow-hidden border-b border-hairline py-4">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-surface to-transparent"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-surface to-transparent"
          aria-hidden
        />
        <div className="marquee-track flex w-max items-center gap-10">
          {[...INDUSTRIES, ...INDUSTRIES].map((item, i) => (
            <span
              key={i}
              className="flex shrink-0 items-center gap-10 text-[0.8125rem] font-medium whitespace-nowrap text-ink-3"
              aria-hidden={i >= INDUSTRIES.length}
            >
              {item}
              <span className="h-1 w-1 rounded-full bg-brand/45" />
            </span>
          ))}
        </div>
      </div>

      <div className="shell">
        <div
          data-reveal
          data-reveal-group
          data-reveal-stagger="0.08"
          className="grid divide-hairline sm:grid-cols-2 sm:divide-x lg:grid-cols-4"
        >
          {METRICS.map((m) => (
            <div
              key={m.label}
              className="border-b border-hairline py-8 sm:border-b-0 sm:px-8 sm:first:pl-0 sm:last:pr-0 lg:py-10"
            >
              <p className="text-[2.25rem] leading-none font-bold tracking-[-0.04em] text-ink lg:text-[2.75rem]">
                <Counter to={m.value} suffix={m.suffix} />
              </p>
              <p className="mt-2.5 text-[0.8125rem] leading-snug text-ink-2">
                {m.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
