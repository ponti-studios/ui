"use client";

import type { ComponentProps } from "react";

import { cn } from "../../lib/utils";

type ProgressBarProps = Omit<ComponentProps<"div">, "children"> & {
  value?: number | null;
  max?: number;
  label: string;
  indicatorClassName?: string;
};

/** Shared progress bar with an accessible numeric equivalent. */
export function ProgressBar({
  value,
  max = 100,
  label,
  className,
  indicatorClassName,
  ...props
}: ProgressBarProps) {
  const safeValue = Math.max(0, Math.min(value ?? 0, max));
  const percent = max > 0 ? (safeValue / max) * 100 : 0;
  return (
    <div
      {...props}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={safeValue}
      className={cn("bg-muted h-2 overflow-hidden rounded-full", className)}
    >
      <div
        className={cn(
          "bg-primary h-full rounded-full transition-[width] duration-500 ease-out motion-reduce:transition-none",
          indicatorClassName,
        )}
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}

type ProgressProps = Omit<ComponentProps<"div">, "children"> & {
  value?: number | null;
  max?: number;
  label?: string;
  indicatorClassName?: string;
};

/** Backwards-compatible shorthand for a 0–100 ProgressBar. */
export function Progress({
  value,
  max = 100,
  label,
  "aria-label": ariaLabel,
  ...props
}: ProgressProps) {
  return (
    <ProgressBar {...props} label={label ?? ariaLabel ?? "Progress"} max={max} value={value ?? 0} />
  );
}

type MeterProps = {
  label: string;
  valueLabel: string;
  percent: number;
  description?: string;
};

/**
 * Labeled progress bar with an accessible text equivalent. Replaces every
 * hand-rolled ratio bar (top merchants, usage meters).
 */
export function Meter({ label, valueLabel, percent, description }: MeterProps) {
  const clamped = Math.max(0, Math.min(100, percent));
  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <span className="text-foreground truncate text-[13px]">{label}</span>
        <span className="text-muted-foreground shrink-0 text-[13px] tabular-nums">
          {valueLabel}
        </span>
      </div>
      <div
        className="bg-muted mt-2 h-1.5 overflow-hidden rounded-full"
        role="img"
        aria-label={`${label}, ${Math.round(clamped)} percent${description ? ` — ${description}` : ""}`}
      >
        <div className="bg-primary h-full rounded-full" style={{ width: `${clamped}%` }} />
      </div>
    </div>
  );
}
