/**
 * The Trawos "Slant T" mark: a top bar and an orange stem leaning under it
 * (T for Trawos, "Track Work Status"; replaced the Inzivo "Z-gate" on 16 Dec
 * 2026). Geometry is the same as the app's design-system/logo.svg so the site
 * and the app render the same mark.
 *
 * The bar uses `currentColor` so the mark inverts correctly on dark panels.
 * `animate` plays the build-in (top bar in from the left, then the stem wipes
 * top-to-bottom) and is reserved for genuine once-per-view moments — never for
 * the header, which remounts. CSS class names keep their old "zgate-" prefix.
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
      aria-label="Trawos"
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
        d="M62 30 L50 88 H36 L48 30 Z"
        fill="#ef6c00"
      />
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Logo className="h-7 w-7 shrink-0" />
      <span className="text-[1.0625rem] font-bold tracking-[-0.03em]">
        Trawos
      </span>
    </span>
  );
}
