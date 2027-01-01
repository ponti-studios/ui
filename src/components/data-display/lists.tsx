"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ReactElement, ReactNode } from "react";

import { cn } from "../../lib/utils";

type RowContentProps = {
  title: ReactNode;
  subtitle?: ReactNode;
  subtitleClassName?: string;
  badges?: ReactNode;
  leading?: ReactNode;
  /** Right-side secondary content (dates, counts). */
  meta?: ReactNode;
  /** Right-side primary content (amounts, totals). */
  trailing?: ReactNode;
  /** Trailing chevron for navigational rows. */
  chevron?: boolean;
  children?: ReactNode;
};

// Rows span the full list edge so hover and focus fills cover the whole row, and the padding
// keeps the text on the same line as the section headings (16px / 20px).
const rowClass = "group flex items-center justify-between gap-4 px-4 py-3.5 sm:px-5";
const rowHoverClass =
  "transition-colors duration-150 hover:bg-muted focus-visible:bg-muted focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring outline-none";

/** The band that names a run of rows: a day in the ledger, a family in a picker. */
export const listHeadingClass =
  "bg-muted/40 px-4 py-2 text-xs font-medium text-muted-foreground sm:px-5";

function RowContent({
  title,
  subtitle,
  subtitleClassName,
  badges,
  leading,
  meta,
  trailing,
  chevron,
  children,
}: RowContentProps) {
  return (
    <>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          {leading}
          <span className="text-foreground truncate font-medium">{title}</span>
          {badges}
        </div>
        {subtitle ? (
          <p className={cn("text-muted-foreground mt-0.5 truncate text-sm", subtitleClassName)}>
            {subtitle}
          </p>
        ) : null}
      </div>
      <div className="text-muted-foreground flex shrink-0 items-center gap-3 text-[13px] numeric">
        {meta}
        {trailing}
        {children}
        {chevron ? (
          <ChevronRight
            aria-hidden
            className="text-muted-foreground group-hover:text-foreground size-4 transition-[translate,color] duration-200 group-hover:translate-x-0.5"
          />
        ) : null}
      </div>
    </>
  );
}

type RowLinkProps = RowContentProps & {
  href?: string;
  /** Replace the anchor with a router link; receives the row's props and children. */
  renderLink?: (linkProps: { className: string; children: ReactNode }) => ReactElement;
  className?: string;
};

/**
 * The universal list row link. Tasks, collections, accounts, and Places all
 * render this: title + badges + subtitle on the left, meta + trailing on the
 * right. Lives inside `ListItems`.
 */
export function RowLink({ href = "#", renderLink, className, ...content }: RowLinkProps) {
  const linkProps = {
    className: cn(rowClass, rowHoverClass, className),
    children: <RowContent {...content} />,
  };
  return renderLink ? renderLink(linkProps) : <a href={href} {...linkProps} />;
}

/** The same row without a destination, for rows that select or open in place. */
export function ListRow({ className, ...content }: RowContentProps & { className?: string }) {
  return (
    <div className={cn(rowClass, className)}>
      <RowContent {...content} />
    </div>
  );
}

type ListItemsProps = {
  children: ReactNode;
  variant?: "divided" | "spaced" | "card";
  ariaLabel?: string;
  className?: string;
  as?: "div" | "ul";
};

export function ListItems({
  children,
  variant = "divided",
  ariaLabel,
  className,
  as = "ul",
}: ListItemsProps) {
  const itemsClassName = cn(
    as === "ul" && variant === "spaced" && "flex flex-col gap-2.5",
    as === "ul" && variant === "divided" && "divide-border divide-y",
    variant === "card" && "border-border bg-card overflow-hidden rounded-3xl border shadow-xs",
    className,
  );

  if (as === "ul") {
    return (
      <ul aria-label={ariaLabel} className={itemsClassName}>
        {children}
      </ul>
    );
  }

  return (
    <div aria-label={ariaLabel} role={ariaLabel ? "list" : undefined} className={itemsClassName}>
      {children}
    </div>
  );
}

export function ListSearch({
  children,
  className,
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <div
      id={id}
      className={cn("border-border bg-muted/30 flex flex-col gap-3 border-b p-4", className)}
    >
      {children}
    </div>
  );
}

export function ListPagination({
  currentPage,
  totalPages,
  onPageChange,
  summary,
}: {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  summary?: ReactNode;
}) {
  return (
    <div className="border-border bg-muted/30 text-muted-foreground flex items-center justify-between gap-4 border-t px-4 py-3 text-sm">
      {summary ? <span>{summary}</span> : <span />}
      {totalPages > 1 ? (
        <nav aria-label="List pagination" className="flex items-center gap-2">
          <span className="tabular-nums">
            Page <span className="numeric">{currentPage + 1}</span> of{" "}
            <span className="numeric">{totalPages}</span>
          </span>
          <button
            aria-label="Previous page"
            className="border-border flex size-8 items-center justify-center rounded-sm border disabled:opacity-40"
            disabled={currentPage <= 0}
            onClick={() => onPageChange(currentPage - 1)}
            type="button"
          >
            <ChevronLeft aria-hidden className="size-4" />
          </button>
          <button
            aria-label="Next page"
            className="border-border flex size-8 items-center justify-center rounded-sm border disabled:opacity-40"
            disabled={currentPage >= totalPages - 1}
            onClick={() => onPageChange(currentPage + 1)}
            type="button"
          >
            <ChevronRight aria-hidden className="size-4" />
          </button>
        </nav>
      ) : null}
    </div>
  );
}

export function ListRoot({
  children,
  className,
  variant = "grouped",
}: {
  children: ReactNode;
  className?: string;
  variant?: "grouped" | "plain";
}) {
  return (
    <div
      className={cn(
        variant === "grouped" && "border-border flex flex-col overflow-hidden rounded-xl border",
        variant === "plain" && "flex flex-col gap-4",
        className,
      )}
    >
      {children}
    </div>
  );
}

export const List = Object.assign(ListRoot, {
  Search: ListSearch,
  Items: ListItems,
  Row: ListRow,
  Pagination: ListPagination,
});
