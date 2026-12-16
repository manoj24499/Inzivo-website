import Logo from "./Logo";

const COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "How it works", href: "/#how-it-works" },
      { label: "Mobile app", href: "/#surfaces" },
      { label: "Admin console", href: "/#admin" },
      { label: "Features", href: "/#features" },
      { label: "Field teams", href: "/#who-its-for" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Pricing", href: "/#pricing" },
      { label: "Security", href: "/#security" },
      { label: "Book a demo", href: "/#demo" },
      { label: "Contact sales", href: "/#demo" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy policy", href: "#" },
      { label: "Terms of service", href: "#" },
      { label: "Data processing", href: "#" },
      { label: "Sub-processors", href: "#" },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="border-t border-hairline bg-surface-muted">
      <div className="shell py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_repeat(3,1fr)] md:gap-8">
          <div>
            <div className="flex items-center gap-2.5 text-ink">
              <Logo className="h-7 w-7" />
              <span className="text-[1.0625rem] font-bold tracking-[-0.03em]">
                Trawos
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-2">
              Photo-verified, geofenced attendance for teams that work in an
              office, from home, and out in the field — with one console behind
              all three.
            </p>
            <p className="mt-6 text-xs text-ink-3">
              Built by Qube Space · Made in India
            </p>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="eyebrow text-ink-3">{col.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-ink-2 transition-colors hover:text-brand"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-hairline pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-ink-3">
            © {new Date().getFullYear()} Qube Space. All rights reserved.
          </p>
          <p className="text-xs text-ink-3">
            Prices in INR, exclusive of GST.
          </p>
        </div>
      </div>
    </footer>
  );
}
