"use client";

import { ChevronRight, SlidersHorizontal } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "../../lib/utils";
import { FormSection } from "../forms/form-section";
import { Button } from "../primitives/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "./sheet";

/** One or two filters read fine by name. Past that it's just noise, so count them. */
function summarize(names: readonly string[]) {
  if (names.length === 0) return "None";
  return names.length > 2 ? `${names.length} applied` : names.join(", ");
}

/**
 * Every filter in the app: a bottom sheet with the controls, opened by a "Filters" row that says
 * what's narrowing the list, or by a small button with a count where something else already
 * shows that (such as removable chips).
 */
export function FiltersSheet({
  applied,
  open,
  onOpenChange,
  onClear,
  trigger = "row",
  className,
  children,
}: {
  /** What each active filter is called. Anything empty is skipped. */
  applied: readonly (string | false | null | undefined)[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onClear: () => void;
  trigger?: "row" | "button";
  /** Styles the row or button. */
  className?: string;
  /** `FormSection` rows. */
  children: ReactNode;
}) {
  const names = applied.filter((name): name is string => Boolean(name));

  return (
    <>
      {trigger === "button" ? (
        <button
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-label={names.length > 0 ? `Filters, ${names.length} applied` : "Filters"}
          className={cn(
            "text-foreground hover:bg-muted focus-visible:ring-ring flex h-10 min-w-10 shrink-0 items-center justify-center gap-1.5 rounded-full px-2.5 text-sm font-medium tabular-nums outline-none transition-colors focus-visible:ring-2 max-sm:h-11 max-sm:min-w-11",
            names.length > 0 && "bg-muted",
            className,
          )}
          onClick={() => onOpenChange(true)}
          type="button"
        >
          <SlidersHorizontal aria-hidden className="size-5" />
          {names.length > 0 ? <span aria-hidden>{names.length}</span> : null}
        </button>
      ) : (
        <button
          aria-haspopup="dialog"
          aria-expanded={open}
          className={cn(
            "flex min-h-12 w-full shrink-0 items-center gap-3 px-4 text-left text-sm",
            className,
          )}
          onClick={() => onOpenChange(true)}
          type="button"
        >
          <SlidersHorizontal aria-hidden className="text-muted-foreground size-5 shrink-0" />
          <span className="text-foreground font-medium">Filters</span>
          <span className="text-muted-foreground ml-auto min-w-0 truncate">{summarize(names)}</span>
          <ChevronRight aria-hidden className="text-muted-foreground size-4 shrink-0" />
        </button>
      )}
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent
          closeClassName="top-1.5 right-2 md:top-1.5 md:right-3"
          data-bottom-sheet=""
          data-filters-sheet=""
        >
          <SheetHeader className="border-border min-h-12 justify-center border-b px-4 sm:px-5">
            <SheetTitle className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
              Filters
            </SheetTitle>
          </SheetHeader>
          <div className="min-h-0 overflow-y-auto p-3">
            <FormSection>{children}</FormSection>
          </div>
          <div className="border-border mt-auto flex flex-col gap-1 border-t p-3">
            {/* Filters apply as you pick them, so this just closes the sheet. */}
            <Button className="w-full" onClick={() => onOpenChange(false)} type="button">
              Apply filters
            </Button>
            {names.length > 0 ? (
              <Button className="w-full" onClick={onClear} type="button" variant="ghost">
                Clear filters
              </Button>
            ) : null}
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
