"use client";

import { ScrollArea as ScrollAreaPrimitive } from "@base-ui/react/scroll-area";
import * as React from "react";

import { cn } from "../../lib/utils";

interface ScrollAreaProps extends React.ComponentProps<typeof ScrollAreaPrimitive.Root> {
  orientation?: "horizontal" | "vertical";
  snap?: "start" | "center" | "none";
  /**
   * Horizontal only. Fades content, with a soft primary-tinted glow, on each
   * side that has more to scroll to. The glow paints outside the box, so an
   * ancestor with `overflow: hidden` will cut it into a hard edge.
   */
  fade?: boolean;
}

/**
 * Full literal class names, not `snap-${snap}` — Tailwind's scanner only
 * picks up complete strings present in the source, so an interpolated class
 * name never generates any CSS.
 */
const SNAP_ALIGN_CLASS_NAME = {
  start: "snap-start",
  center: "snap-center",
  none: undefined,
} as const satisfies Record<NonNullable<ScrollAreaProps["snap"]>, string | undefined>;

/**
 * Overlay scrollbar: invisible at rest, fades in on hover/scroll and back
 * out on idle (data-hovering / data-scrolling from Base UI). Opacity-only,
 * transitions (not keyframes) since hover/scroll toggle rapidly.
 */
const scrollbarClassName = cn(
  "flex touch-none p-0.5 opacity-0 transition-opacity duration-150 ease-out",
  "data-[hovering]:opacity-100 data-[scrolling]:opacity-100",
  "data-[orientation=vertical]:w-2.5",
  "data-[orientation=horizontal]:h-2.5 data-[orientation=horizontal]:flex-col",
);

/**
 * A zero-width box that is all shadow: soft on every side, and shadows never
 * add scrollable overflow, so it can spill past the edge without making the
 * page scroll sideways.
 */
const glowClassName = cn(
  "pointer-events-none absolute inset-y-1/4 w-0 opacity-0 transition-opacity duration-150 ease-out",
  "shadow-[0_0_24px_14px_color-mix(in_srgb,var(--primary)_20%,transparent)]",
);

const ScrollArea = React.forwardRef<HTMLDivElement, ScrollAreaProps>(
  (
    { className, children, orientation = "horizontal", snap = "none", fade = true, ...props },
    ref,
  ) => {
    const fades = fade && orientation === "horizontal";
    return (
      <ScrollAreaPrimitive.Root
        ref={ref}
        className={cn(
          "group/scroll-area relative flex min-w-0",
          !fades && "overflow-hidden",
          orientation === "horizontal" ? "flex-row" : "flex-col",
          className,
        )}
        {...props}
      >
        <ScrollAreaPrimitive.Viewport
          className={cn(
            "scrollbar-hide flex overflow-auto rounded-[inherit]",
            fades && "scroll-area-fade-x",
            orientation === "horizontal" ? "min-w-0 flex-1 flex-row" : "min-h-0 flex-1 flex-col",
            snap !== "none" && (orientation === "horizontal" ? "snap-x" : "snap-y"),
            snap !== "none" && "snap-mandatory",
          )}
        >
          {/* Base UI re-measures overflow when this box resizes; without it, items that
              arrive after mount never update the fades or the scrollbar. */}
          <ScrollAreaPrimitive.Content
            className={cn(
              "flex flex-[1_0_auto]",
              orientation === "horizontal" ? "flex-row" : "flex-col",
            )}
            // Base UI asks for at least the content's width, which would stop text
            // in a vertical list from wrapping or truncating.
            style={orientation === "vertical" ? { minWidth: 0 } : undefined}
          >
            {React.Children.map(children, (child) => {
              if (!React.isValidElement(child)) return child;
              return React.cloneElement(child as React.ReactElement<{ className?: string }>, {
                className: cn(
                  SNAP_ALIGN_CLASS_NAME[snap],
                  (child.props as { className?: string }).className,
                ),
              });
            })}
          </ScrollAreaPrimitive.Content>
        </ScrollAreaPrimitive.Viewport>
        {fades && (
          <>
            <div
              aria-hidden="true"
              data-slot="scroll-area-glow-start"
              className={cn(
                glowClassName,
                "left-0 group-data-[overflow-x-start]/scroll-area:opacity-100",
              )}
            />
            <div
              aria-hidden="true"
              data-slot="scroll-area-glow-end"
              className={cn(
                glowClassName,
                "right-0 group-data-[overflow-x-end]/scroll-area:opacity-100",
              )}
            />
          </>
        )}
        <ScrollAreaPrimitive.Scrollbar orientation="horizontal" className={scrollbarClassName}>
          <ScrollAreaPrimitive.Thumb className="bg-foreground/40 hover:bg-foreground/60 relative flex-1 rounded-full transition-colors duration-150 ease" />
        </ScrollAreaPrimitive.Scrollbar>
        <ScrollAreaPrimitive.Scrollbar orientation="vertical" className={scrollbarClassName}>
          <ScrollAreaPrimitive.Thumb className="bg-foreground/40 hover:bg-foreground/60 relative flex-1 rounded-full transition-colors duration-150 ease" />
        </ScrollAreaPrimitive.Scrollbar>
        <ScrollAreaPrimitive.Corner />
      </ScrollAreaPrimitive.Root>
    );
  },
);

ScrollArea.displayName = "ScrollArea";

export { ScrollArea };
export type { ScrollAreaProps };
