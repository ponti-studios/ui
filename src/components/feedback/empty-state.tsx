"use client";

import type { ReactNode } from "react";

import { PanelState } from "./panel-state";

export interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
  children?: ReactNode;
  className?: string;
  layout?: "centered" | "inline";
  size?: "md" | "lg";
  variant?: "default" | "dashed" | "quiet" | "search";
}

/** Empty state communicates an absence of content; styled as PanelState. */
export function EmptyState({
  icon,
  title,
  description,
  action,
  children,
  className,
}: EmptyStateProps) {
  return (
    <PanelState
      action={action}
      className={className}
      description={description}
      icon={icon}
      title={title}
    >
      {children}
    </PanelState>
  );
}
