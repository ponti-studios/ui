"use client";

import { Search, X } from "lucide-react";
import type { Ref } from "react";

import { cn } from "../../lib/utils";

type SearchInputProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  ariaLabel: string;
  onClear?: () => void;
  className?: string;
  inputClassName?: string;
  ref?: Ref<HTMLInputElement>;
};

/**
 * Search field with icon affordance and optional clear button. Replaces
 * the hand-rolled search inputs in filter bars.
 */
export function SearchInput({
  value,
  onChange,
  placeholder = "Search…",
  ariaLabel,
  onClear,
  className,
  inputClassName,
  ref,
}: SearchInputProps) {
  return (
    <div className={cn("relative", className)}>
      <Search
        aria-hidden
        className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2"
      />
      <input
        ref={ref}
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
        className={cn(
          "border-border bg-muted text-foreground placeholder:text-muted-foreground focus:border-ring h-10 w-full rounded-sm border pr-9 pl-9 text-sm outline-none transition-colors [&::-webkit-search-cancel-button]:hidden",
          inputClassName,
        )}
      />
      {value && onClear ? (
        <button
          type="button"
          onClick={onClear}
          aria-label="Clear search"
          className="text-muted-foreground hover:bg-muted hover:text-foreground absolute top-1/2 right-2 flex size-6 -translate-y-1/2 items-center justify-center rounded-full transition-colors"
        >
          <X aria-hidden className="size-3.5" />
        </button>
      ) : null}
    </div>
  );
}
