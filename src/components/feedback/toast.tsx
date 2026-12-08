import * as React from "react";

import { cn } from "../../lib/utils";

export type ToastProps = {
  /** What happened. Empty hides the toast. */
  message: string;
  /** Called when the toast's time is up. Clear `message` here. */
  onDismiss: () => void;
  /** How long it stays, in milliseconds. */
  duration?: number;
  /** Positions the toast, e.g. `bottom-24` to clear a dock. */
  className?: string;
};

/** A short note that something happened, pinned to the bottom of the screen. */
export function Toast({ message, onDismiss, duration = 4000, className }: ToastProps) {
  // Held in a ref so a parent re-rendering doesn't restart the clock.
  const dismiss = React.useRef(onDismiss);
  React.useEffect(() => {
    dismiss.current = onDismiss;
  });
  React.useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => dismiss.current(), duration);
    return () => clearTimeout(timer);
  }, [message, duration]);

  return (
    // Always rendered, so screen readers hear the message arrive.
    <output
      data-slot="toast"
      className={cn(
        "pointer-events-none fixed inset-x-4 bottom-6 z-50 flex justify-center",
        className,
      )}
    >
      {message ? (
        <span className="bg-foreground text-background rounded-full px-4 py-2 text-sm font-medium shadow-lg">
          {message}
        </span>
      ) : null}
    </output>
  );
}
