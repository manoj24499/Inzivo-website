import { Lock } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import { SECURITY } from "@/lib/content";

export default function Security() {
  return (
    <section
      id="security"
      className="relative scroll-mt-24 overflow-hidden bg-panel py-20 md:py-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(46% 38% at 82% 100%, rgba(239,108,0,.14) 0%, rgba(36,30,25,0) 70%)",
        }}
      />

      <div className="shell relative">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:h-fit">
            <SectionHeading
              eyebrow="Trust"
              title="An attendance record is only worth the hardest thing it resists"
              lede="Which is why none of the checks that matter happen on the phone. The app mirrors them for instant feedback; the server decides."
              onDark
            />

            <div
              data-reveal="up"
              data-reveal-delay="0.2"
              className="mt-9 flex items-start gap-3.5 rounded-md border border-hairline-dark bg-panel-2 p-5"
            >
              <Lock
                className="mt-0.5 h-4 w-4 shrink-0 text-brand-soft"
                strokeWidth={2.25}
              />
              <p className="text-[0.875rem] leading-relaxed text-on-dark-2">
                One caveat we&rsquo;ll state plainly: mock-location blocking
                stops the common fake-GPS app, not a fully rooted and
                instrumented device. If that threat model matters to you, pair
                Anywhere mode with face enrolment and the visit trail.
              </p>
            </div>
          </div>

          <div
            data-reveal
            data-reveal-group
            data-reveal-stagger="0.07"
            className="grid gap-px overflow-hidden rounded-md border border-hairline-dark bg-hairline-dark sm:grid-cols-2"
          >
            {SECURITY.map((s) => (
              <div key={s.title} className="bg-panel-2 p-6">
                <h3 className="text-[1rem] leading-snug font-bold tracking-[-0.02em] text-on-dark">
                  {s.title}
                </h3>
                <p className="mt-3 text-[0.875rem] leading-relaxed text-on-dark-2">
                  {s.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
