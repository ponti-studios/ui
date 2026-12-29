"use client";

import type { ReactNode } from "react";

import { cn } from "../../lib/utils";

export type PanelStateProps = {
  title: string;
  description?: string;
  icon?: ReactNode;
  action?: ReactNode;
  children?: ReactNode;
  className?: string;
};

/** Shared empty/error/loading panel so domains stop hand-rolling variants. */
export function PanelState({
  title,
  description,
  icon,
  action,
  children,
  className,
}: PanelStateProps) {
  return (
    <div className={cn("flex flex-col items-center gap-3 px-6 py-14 text-center", className)}>
      {icon ? (
        <span className="border-border bg-muted text-muted-foreground flex size-12 items-center justify-center rounded-sm border [&_svg]:size-5">
          {icon}
        </span>
      ) : null}
      <p className="text-foreground text-[15px] font-medium">{title}</p>
      {description ? (
        <p className="text-muted-foreground max-w-sm text-sm leading-relaxed">{description}</p>
      ) : null}
      {children}
      {action ? <div className="mt-1">{action}</div> : null}
    </div>
  );
}
