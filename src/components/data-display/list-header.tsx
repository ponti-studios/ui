import type { ReactNode } from "react";

import { cn } from "../../lib/utils";

export interface ListHeaderProps {
  title: ReactNode;
  /** Count shown as a small mono pill beside the title. */
  count?: number;
  description?: ReactNode;
  /** Trailing action: your own button or link, aligned with the title. */
  action?: ReactNode;
  className?: string;
}

/**
 * The strip that caps a list: larger title, optional count pill and
 * description, and a trailing action vertically centred against the title.
 * Render it as the first child of a SurfacePanel (or any rounded surface) so
 * the strip follows the card's corners.
 */
export function ListHeader({ title, count, description, action, className }: ListHeaderProps) {
  return (
    <div
      className={cn(
        "border-border bg-muted flex items-center justify-between gap-3 border-b px-5 py-3.5",
        className,
      )}
    >
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <h2 className="text-foreground truncate text-[17px] font-semibold tracking-[-0.01em]">
            {title}
          </h2>
          {count != null ? (
            <span className="bg-secondary text-muted-foreground shrink-0 rounded-full px-2 py-0.5 font-mono text-[11px] tabular-nums">
              {count}
            </span>
          ) : null}
        </div>
        {description ? (
          <p className="text-muted-foreground mt-0.5 text-[13px]">{description}</p>
        ) : null}
      </div>
      {action ? <div className="flex shrink-0 items-center gap-2">{action}</div> : null}
    </div>
  );
}
