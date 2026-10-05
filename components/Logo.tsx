/**
 * The Inzivo "Z-gate" mark: a top bar, a bottom bar, and an orange diagonal
 * stroke connecting them. Geometry is lifted verbatim from
 * design-system/logo.svg so the site and the app render the same mark.
 *
 * The bars use `currentColor` so the mark inverts correctly on dark panels.
 * `animate` plays the documented build-in (top bar in from the left, diagonal
 * wipes top-to-bottom, bottom bar in from the right) and is reserved for
 * genuine once-per-view moments — never for the header, which remounts.
 */
export default function Logo({
  className = "",
  animate = false,
}: {
  className?: string;
  animate?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 104 104"
      className={`${animate ? "zgate-animate " : ""}${className}`}
      role="img"
      aria-label="Inzivo"
      fill="none"
    >
      <rect
        className="zgate-top"
        x="16"
        y="16"
        width="72"
        height="14"
        fill="currentColor"
      />
      <path
        className="zgate-diagonal"
        d="M88 16 L38 88 H16 L66 16 Z"
        fill="#ef6c00"
      />
      <rect
        className="zgate-bottom"
        x="16"
        y="74"
        width="72"
        height="14"
        fill="currentColor"
      />
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Logo className="h-7 w-7 shrink-0" />
      <span className="text-[1.0625rem] font-bold tracking-[-0.03em]">
        Inzivo
      </span>
    </span>
  );
}
