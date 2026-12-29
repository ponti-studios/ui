"use client";

import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";

import { cn } from "../../lib/utils";
import { SectionCard } from "./section-card";

type SurfacePanelProps<T extends ElementType = "div"> = {
  as?: T;
  className?: string;
  children?: ReactNode;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "className" | "children">;

/** Rounded, bordered surface panel — the same shell as SectionCard. */
export function SurfacePanel<T extends ElementType = "div">({
  as,
  className,
  children,
  ...props
}: SurfacePanelProps<T>) {
  if (!as) {
    return <SectionCard className={className}>{children}</SectionCard>;
  }
  const Component = as as ElementType;
  return (
    <Component
      className={cn("border-border bg-card overflow-hidden rounded-3xl border", className)}
      {...(props as Record<string, unknown>)}
    >
      {children}
    </Component>
  );
}
