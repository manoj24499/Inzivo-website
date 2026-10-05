import { Check, Monitor, Smartphone } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import PhoneFrame from "../mock/PhoneFrame";
import {
  NotificationStack,
  SelfServiceScreen,
} from "../mock/SelfServiceMock";
import { SURFACES } from "@/lib/content";

const ICONS = { mobile: Smartphone, console: Monitor };

export default function Surfaces() {
  return (
    <section
      id="surfaces"
      className="relative scroll-mt-24 overflow-hidden bg-panel py-20 md:py-28"
    >
      {/* Faint orange wash so the dark panel isn't a flat rectangle */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(52% 40% at 50% 0%, rgba(239,108,0,.16) 0%, rgba(36,30,25,0) 68%)",
        }}
      />

      <div className="shell relative">
        <SectionHeading
          eyebrow="Two ways in"
          title="One app for your team. One console for you."
          lede="Employees get the half they actually care about — their hours, their leave, their reminders. You get everything else. Neither side has to ask the other for a number."
          align="center"
          onDark
        />

        {/* Self-service + notifications */}
        <div className="mt-14 grid items-center gap-10 lg:grid-cols-[auto_1fr] lg:gap-14">
          <div data-reveal="scale" className="flex justify-center">
            <PhoneFrame width="min(17.5rem, 78vw)">
              <SelfServiceScreen />
            </PhoneFrame>
          </div>

          <div data-reveal="right" data-reveal-delay="0.12">
            <h3 className="text-[1.375rem] font-bold tracking-[-0.03em] text-on-dark md:text-[1.625rem]">
              The questions HR stops being asked
            </h3>
            <p className="mt-4 max-w-xl text-[0.9375rem] leading-relaxed text-on-dark-2">
              How many leave days do I have left. What were my hours last month.
              Can someone reset my PIN. All of it is in the employee&rsquo;s own
              app, so the answer arrives without a message being sent — and the
              app tells them what they need to know before they think to ask.
            </p>

            <div className="mt-7">
              <NotificationStack />
            </div>

            <p className="mt-4 text-[0.7rem] text-on-dark-3">
              An interactive recreation of the real screens, not a photograph
            </p>
          </div>
        </div>

        {/* The two surfaces */}
        <div
          data-reveal
          data-reveal-group
          data-reveal-stagger="0.1"
          className="mt-16 grid gap-4 md:grid-cols-2"
        >
          {SURFACES.map((s) => {
            const Icon = ICONS[s.id as keyof typeof ICONS];
            return (
              <div
                key={s.id}
                className="flex flex-col rounded-md border border-hairline-dark bg-panel-2 p-6 transition-colors duration-300 hover:border-brand/40 md:p-7"
              >
                <span className="grid h-10 w-10 place-items-center rounded-sm bg-brand/15">
                  <Icon className="h-5 w-5 text-brand-soft" strokeWidth={2} />
                </span>

                <h3 className="mt-5 text-[1.125rem] font-bold tracking-[-0.025em] text-on-dark">
                  {s.name}
                </h3>
                <p className="mt-1 text-[0.7rem] font-semibold tracking-[0.1em] text-brand-soft uppercase">
                  {s.where}
                </p>
                <p className="mt-4 text-[0.9375rem] leading-relaxed text-on-dark-2">
                  {s.body}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-hairline-dark pt-5">
                  {s.points.map((p) => (
                    <li key={p} className="flex gap-2.5">
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-soft"
                        strokeWidth={3}
                      />
                      <span className="text-[0.8125rem] leading-snug text-on-dark-2">
                        {p}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
