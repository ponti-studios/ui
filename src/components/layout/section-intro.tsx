"use client";

import type { ReactNode } from "react";

import { PageHeader } from "./page-header";

export interface SectionIntroProps {
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
}

/**
 * Page-level heading composition: optional eyebrow, title, description, and
 * an optional trailing actions slot. Uses the shared PageHeader title scale.
 */
export function SectionIntro({ eyebrow, title, description, actions }: SectionIntroProps) {
  return (
    <div>
      {eyebrow ? (
        <div className="text-muted-foreground mb-2 font-mono text-[11px] tracking-[0.16em] uppercase">
          {eyebrow}
        </div>
      ) : null}
      <PageHeader actions={actions} description={description} title={title} />
    </div>
  );
}
