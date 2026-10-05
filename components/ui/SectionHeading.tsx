import type { ReactNode } from "react";

/**
 * The single heading treatment used by every section: a ruled eyebrow, a
 * split-word display line, and an optional lede. Keeping it in one place is
 * what makes eight very different sections still read as one site.
 */
export default function SectionHeading({
  eyebrow,
  title,
  lede,
  align = "left",
  onDark = false,
  className = "",
}: {
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  align?: "left" | "center";
  onDark?: boolean;
  className?: string;
}) {
  const centered = align === "center";

  return (
    <div
      className={`${centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"} ${className}`}
    >
      <div
        data-reveal="fade"
        className={`flex items-center gap-3 ${centered ? "justify-center" : ""}`}
      >
        <span
          aria-hidden
          className={`h-px w-8 ${onDark ? "bg-hairline-dark" : "bg-hairline-strong"}`}
        />
        <span className={`eyebrow ${onDark ? "text-brand-soft" : "text-brand"}`}>
          {eyebrow}
        </span>
      </div>

      <h2
        data-reveal="words"
        className={`mt-5 text-h2 font-bold text-balance ${onDark ? "text-on-dark" : "text-ink"}`}
      >
        {title}
      </h2>

      {lede && (
        <p
          data-reveal="up"
          data-reveal-delay="0.1"
          className={`mt-5 text-[1.0625rem] leading-relaxed ${onDark ? "text-on-dark-2" : "text-ink-2"} ${centered ? "mx-auto max-w-2xl" : "max-w-2xl"}`}
        >
          {lede}
        </p>
      )}
    </div>
  );
}
