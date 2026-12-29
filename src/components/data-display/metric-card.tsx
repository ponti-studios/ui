"use client";

import type { ComponentProps, ReactNode } from "react";

import { cn } from "../../lib/utils";

/** Small label + big tabular figure. Used for stat strips and overviews. */
export function Stat({
  label,
  value,
  sub,
  tone = "default",
}: {
  label: string;
  value: ReactNode;
  sub?: ReactNode;
  tone?: "default" | "danger";
}) {
  return (
    <div className="min-w-0">
      <p className="text-muted-foreground truncate font-mono text-[10px] tracking-[0.16em] uppercase">
        {label}
      </p>
      <p
        className={cn(
          "mt-1 truncate text-2xl font-semibold tabular-nums",
          tone === "danger" ? "text-destructive-text" : "text-foreground",
        )}
      >
        {value}
      </p>
      {sub ? <p className="text-muted-foreground mt-0.5 truncate text-[13px]">{sub}</p> : null}
    </div>
  );
}

interface MetricCardProps extends Omit<ComponentProps<"div">, "children"> {
  label: string;
  value: ReactNode;
  change?: ReactNode;
}

/** Label/value/change stat tile, styled with Stat. */
export function MetricCard({ label, value, change, className, ...props }: MetricCardProps) {
  return (
    <div className={cn("min-w-0", className)} {...props}>
      <Stat label={label} sub={change} value={value ?? "—"} />
    </div>
  );
}
