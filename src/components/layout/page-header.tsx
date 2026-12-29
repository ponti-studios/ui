"use client";

import type { ReactNode } from "react";

export type PageHeaderProps = {
  title: ReactNode;
  description?: ReactNode;
  /** The one number the page is about, shown large under the title. */
  figure?: ReactNode;
  badges?: ReactNode;
  actions?: ReactNode;
};

/** The only page title. Actions share the title's row. */
export function PageHeader({ title, description, figure, badges, actions }: PageHeaderProps) {
  return (
    <header className="mb-6">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <div className="min-w-0">
          <h1
            className="text-foreground text-3xl font-semibold text-balance sm:text-4xl"
            style={{ letterSpacing: "-0.03em", lineHeight: 1.05 }}
          >
            {title}
          </h1>
        </div>
        {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
      </div>
      {description ? <p className="text-muted-foreground mt-2 text-sm">{description}</p> : null}
      {figure ? (
        <p className="text-foreground mt-4 text-5xl font-medium tracking-tight tabular-nums">
          {figure}
        </p>
      ) : null}
      {badges ? <div className="mt-3 flex flex-wrap gap-2">{badges}</div> : null}
    </header>
  );
}
