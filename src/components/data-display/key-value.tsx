"use client";

import type { ReactNode } from "react";

import { cn } from "../../lib/utils";

type KeyValueProps = {
  label: ReactNode;
  value: ReactNode;
  tone?: "default" | "success" | "danger";
  className?: string;
};

const TONES = {
  default: "text-foreground",
  success: "text-success-text",
  danger: "text-destructive-text",
} as const;

/**
 * Label/value row for totals, settings, and summary lists. Compose
 * inside KeyValueList for hairline dividers.
 */
export function KeyValue({ label, value, tone = "default", className }: KeyValueProps) {
  return (
    <div className={cn("flex items-center justify-between gap-4 py-4", className)}>
      <span className="text-muted-foreground inline-flex items-center gap-2 text-[13px]">
        {label}
      </span>
      <span className={cn("text-right text-lg font-medium tabular-nums", TONES[tone])}>
        {value}
      </span>
    </div>
  );
}

export function KeyValueList({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "divide-border border-border mt-6 flex flex-1 flex-col justify-between divide-y border-t",
        className,
      )}
    >
      {children}
    </div>
  );
}
