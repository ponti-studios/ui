"use client";

import { m } from "motion/react";
import { useId } from "react";

import { cn } from "../../lib/utils";

export type FilterTabOption<T extends string = string> = {
  value: T;
  label: string;
};

/** Shared tab-like filter control (Open / Completed / All …). */
export function FilterTabs<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  surface = "default",
}: {
  options: readonly FilterTabOption<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
  /** `inset` sits inside a muted list row, so it takes the card color and a dark pill. */
  surface?: "default" | "inset";
}) {
  const inset = surface === "inset";
  // Unique per instance: two FilterTabs on one page must not fight over the
  // same shared-layout highlight.
  const activeLayoutId = useId();
  return (
    <div
      aria-label={ariaLabel}
      className={cn(
        "inline-flex items-center gap-0.5 rounded-full",
        inset ? "bg-card p-0.5" : "bg-muted border-border border p-1",
      )}
      role="group"
    >
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <button
            key={option.value}
            aria-pressed={selected}
            className={cn(
              "relative rounded-full text-[13px] font-medium whitespace-nowrap transition-colors",
              inset ? "px-3 py-1" : "px-3.5 py-1.5",
              selected
                ? inset
                  ? "text-background"
                  : "text-primary-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
            onClick={() => onChange(option.value)}
            type="button"
          >
            {selected ? (
              <m.span
                className={cn(
                  "absolute inset-0 rounded-full",
                  inset ? "bg-foreground" : "bg-primary",
                )}
                layoutId={activeLayoutId}
                transition={{ type: "spring", stiffness: 500, damping: 38 }}
              />
            ) : null}
            <span className="relative">{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}
