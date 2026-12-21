/* Shared layout for the legal pages (privacy policy, terms of service): numbered sections, a sticky
   "on this page" list on wide screens, and the last-updated date at the bottom. */

export type LegalSection = { id: string; title: string; body: React.ReactNode };

export default function LegalPage({
  title,
  sections,
  updated,
}: {
  title: string;
  sections: LegalSection[];
  updated: string;
}) {
  return (
    <div className="bg-bg pb-24 pt-28 text-ink md:pt-36">
      <div className="shell grid gap-12 lg:grid-cols-[220px_1fr] lg:gap-16">
        <header className="lg:col-span-2">
          <p className="eyebrow text-brand-dark">Legal</p>
          <h1 className="mt-4 text-h1 font-semibold">{title}</h1>
        </header>

        <nav aria-label="On this page" className="hidden lg:block">
          <ul className="sticky top-28 space-y-2 border-l border-hairline pl-4 text-[13.5px]">
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="text-ink-2 transition-colors hover:text-brand">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <article className="max-w-[72ch] space-y-12 text-[15.5px] leading-[1.75] text-ink/85 [&_a]:font-semibold [&_a]:text-brand [&_a:hover]:underline [&_li]:relative [&_li]:pl-5 [&_li]:before:absolute [&_li]:before:left-0 [&_li]:before:top-[0.75em] [&_li]:before:h-1.5 [&_li]:before:w-1.5 [&_li]:before:rounded-full [&_li]:before:bg-brand/70 [&_p+p]:mt-4 [&_strong]:font-semibold [&_strong]:text-ink [&_ul]:space-y-3">
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} className="scroll-mt-28 border-t border-hairline pt-8 first:border-0 first:pt-0">
              <h2 className="mb-4 flex items-baseline gap-3 text-[22px] font-semibold tracking-[-0.02em] text-ink">
                <span className="font-mono text-[12px] font-medium text-brand">{String(i + 1).padStart(2, "0")}</span>
                {s.title}
              </h2>
              {s.body}
            </section>
          ))}
          <p className="border-t border-hairline pt-6 font-mono text-[12.5px] text-ink-3">Last updated: {updated}</p>
        </article>
      </div>
    </div>
  );
}
