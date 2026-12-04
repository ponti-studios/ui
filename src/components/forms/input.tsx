"use client";

import * as React from "react";

import { cn } from "../../lib/utils";

interface InputProps extends React.ComponentProps<"input"> {
  /** A caution that does not block submission; error outranks it. */
  warning?: boolean;
}

function Input({ className, type, warning, ...props }: InputProps) {
  return (
    <input
      type={type}
      data-slot="input"
      data-warning={warning ? "true" : undefined}
      className={cn(
        "bg-background text-foreground border-input h-9 w-full min-w-0 rounded-xl border px-3 py-1 text-base transition-colors md:text-sm",
        "file:text-foreground file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium",
        "placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground",
        "focus-visible:ring-ring focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none",
        "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        "read-only:bg-secondary read-only:cursor-default",
        "aria-invalid:border-destructive aria-invalid:ring-destructive/20",
        "data-[warning=true]:border-warning data-[warning=true]:ring-warning/30",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
