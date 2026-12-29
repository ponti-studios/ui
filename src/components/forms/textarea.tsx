"use client";

import * as React from "react";

import { cn } from "../../lib/utils";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "font-mono border-border bg-background text-foreground placeholder:text-muted-foreground focus-visible:border-sky-400 focus-visible:ring-sky-400 w-full resize-none rounded-lg border px-3 py-2 text-sm outline-none transition-colors focus-visible:ring-1 focus-visible:ring-inset disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive",
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };
