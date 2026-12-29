"use client";

import type { ReactNode } from "react";

export function CardHeader({ title, action }: { title: string; action?: ReactNode }) {
  return (
    <div className="flex min-h-12 items-center justify-between gap-4 p-4">
      <h3 className="text-foreground min-w-0 text-base leading-6 font-semibold">{title}</h3>
      {action ? <div className="flex shrink-0 items-center gap-2">{action}</div> : null}
    </div>
  );
}
