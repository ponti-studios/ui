"use client";

import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { createPortal } from "react-dom";

type SelectionBarProps = {
  open: boolean;
  /** Names the region for screen readers, e.g. "Selected transactions". */
  label: string;
  children: ReactNode;
};

/**
 * The bar that appears when rows are ticked, pinned to the bottom of the
 * screen. Rendered into document.body so `position: fixed` stays pinned to the
 * screen even inside a transformed route wrapper.
 */
export function SelectionBar({ open, label, children }: SelectionBarProps) {
  const reduceMotion = useReducedMotion();
  // document.body only exists in the browser.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return createPortal(
    <AnimatePresence initial={false}>
      {open && (
        <m.section
          aria-label={label}
          animate={{ opacity: 1, transform: "translateY(0px)" }}
          className="border-foreground/10 bg-foreground text-background fixed inset-x-2 bottom-[var(--dock-bottom,0.5rem)] z-40 mx-auto flex max-w-2xl flex-col gap-1 rounded-3xl border p-2 shadow-2xl sm:inset-x-3"
          data-slot="selection-bar"
          exit={{ opacity: 0, transform: reduceMotion ? "none" : "translateY(8px)" }}
          initial={{ opacity: 0, transform: reduceMotion ? "none" : "translateY(12px)" }}
          transition={{ duration: reduceMotion ? 0.08 : 0.16, ease: [0.23, 1, 0.32, 1] }}
        >
          {children}
        </m.section>
      )}
    </AnimatePresence>,
    document.body,
  );
}
