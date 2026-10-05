import type { ReactNode } from "react";
import { Lock } from "lucide-react";

/** Desktop browser chrome for the admin-console mockups. */
export default function BrowserFrame({
  url = "app.inzivo.com/admin/dashboard",
  children,
  className = "",
}: {
  url?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-lg border border-hairline bg-surface ${className}`}
      style={{
        boxShadow:
          "0 1px 2px rgba(26,21,18,.06), 0 24px 48px -12px rgba(26,21,18,.22)",
      }}
    >
      {/* Title bar */}
      <div className="flex items-center gap-3 border-b border-hairline bg-surface-muted px-3.5 py-2.5">
        <span className="flex shrink-0 gap-1.5" aria-hidden>
          <span className="h-[0.6rem] w-[0.6rem] rounded-full bg-[#dfd6cd]" />
          <span className="h-[0.6rem] w-[0.6rem] rounded-full bg-[#dfd6cd]" />
          <span className="h-[0.6rem] w-[0.6rem] rounded-full bg-[#dfd6cd]" />
        </span>
        <span className="flex min-w-0 flex-1 items-center gap-1.5 rounded-full border border-hairline bg-surface px-3 py-1">
          <Lock className="h-2.5 w-2.5 shrink-0 text-ok" strokeWidth={3} />
          <span className="truncate text-[0.66rem] text-ink-2">{url}</span>
        </span>
      </div>
      {children}
    </div>
  );
}
