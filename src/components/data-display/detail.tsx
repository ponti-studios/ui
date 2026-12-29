"use client";

import type { ReactNode } from "react";

import { SectionCard } from "../layout/section-card";

type DetailSectionProps = {
  title: string;
  children: ReactNode;
  index?: number;
};

/** Card section with an eyebrow title. Replaces every `cardClass` block. */
export function DetailSection({ title, children, index = 0 }: DetailSectionProps) {
  return (
    <SectionCard index={index}>
      <div className="p-5 sm:p-6">
        <h2 className="text-muted-foreground mb-4 font-mono text-[11px] tracking-[0.16em] uppercase">
          {title}
        </h2>
        {children}
      </div>
    </SectionCard>
  );
}

type DetailFieldProps = {
  label: string;
  value?: ReactNode;
  mono?: boolean;
};

/** Label/value fact. Renders nothing when the value is empty. */
export function DetailField({ label, value, mono }: DetailFieldProps) {
  if (!value) return null;
  return (
    <div className="min-w-0">
      <p className="text-muted-foreground font-mono text-[10px] tracking-[0.14em] uppercase">
        {label}
      </p>
      <p
        className={mono ? "text-foreground mt-1 font-mono text-sm" : "text-foreground mt-1 text-sm"}
      >
        {value}
      </p>
    </div>
  );
}
