"use client";

import { m } from "motion/react";
import type { ReactNode } from "react";

import { cn } from "../../lib/utils";

export type SectionCardProps = {
  children?: ReactNode;
  className?: string;
  /** Stagger index for the entrance animation. */
  index?: number;
};

/** Raised surface every domain builds on. */
export function SectionCard({ children, className, index = 0 }: SectionCardProps) {
  return (
    <m.section
      animate={{ opacity: 1, y: 0 }}
      className={cn("border-border bg-card overflow-hidden rounded-3xl border", className)}
      initial={{ opacity: 0, y: 16 }}
      transition={{
        delay: Math.min(index * 0.06, 0.3),
        type: "spring",
        stiffness: 280,
        damping: 30,
      }}
    >
      {children}
    </m.section>
  );
}
