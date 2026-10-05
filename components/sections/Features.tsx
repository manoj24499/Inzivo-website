import { Check } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import { GeofenceMapMock, ReimbursementMock } from "../mock/FeatureMocks";
import { FEATURES } from "@/lib/content";

/** Wide cells carry a mockup; the rest are text. Keyed by feature id. */
const MOCKS: Record<string, React.ReactNode> = {
  geofence: <GeofenceMapMock />,
  reimbursement: <ReimbursementMock />,
};

export default function Features() {
  const wide = FEATURES.filter((f) => f.size === "wide");
  const rest = FEATURES.filter((f) => f.size !== "wide");

  return (
    <section
      id="features"
      className="relative scroll-mt-24 border-b border-hairline py-20 md:py-28"
    >
      <div className="shell">
        <SectionHeading
          eyebrow="More in the box"
          title="The parts you only discover you needed in month two"
          lede="Attendance software gets bought on check-in and lived with on everything else — the half-day someone took, the claim nobody can verify, the radius that was drawn slightly wrong."
        />

        {/* Two mockup-led features */}
        <div className="mt-14 grid gap-4 lg:grid-cols-2">
          {wide.map((f) => (
            <article
              key={f.id}
              data-reveal="up"
              className="flex flex-col overflow-hidden rounded-lg border border-hairline bg-surface p-5 md:p-6"
            >
              <span className="eyebrow text-brand">{f.eyebrow}</span>
              <h3 className="mt-3 text-[1.25rem] leading-snug font-bold tracking-[-0.028em] text-balance md:text-[1.375rem]">
                {f.title}
              </h3>
              <p className="mt-3.5 text-[0.9375rem] leading-relaxed text-ink-2">
                {f.body}
              </p>

              {f.points && (
                <ul className="mt-5 space-y-2.5">
                  {f.points.map((p) => (
                    <li key={p} className="flex gap-2.5">
                      <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-brand-muted">
                        <Check
                          className="h-2.5 w-2.5 text-brand"
                          strokeWidth={3.5}
                        />
                      </span>
                      <span className="text-[0.8125rem] leading-snug text-ink-2">
                        {p}
                      </span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-6">{MOCKS[f.id]}</div>
            </article>
          ))}
        </div>

        {/* The remaining four, as a hairline-ruled grid */}
        <div
          data-reveal
          data-reveal-group
          data-reveal-stagger="0.07"
          className="mt-4 grid gap-px overflow-hidden rounded-lg border border-hairline bg-hairline sm:grid-cols-2"
        >
          {rest.map((f) => (
            <article key={f.id} className="bg-surface p-6 md:p-7">
              <span className="eyebrow text-brand">{f.eyebrow}</span>
              <h3 className="mt-3 text-[1.0625rem] font-bold tracking-[-0.022em]">
                {f.title}
              </h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-2">
                {f.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
