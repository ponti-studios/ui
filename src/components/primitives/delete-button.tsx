"use client";

import { Trash2 } from "lucide-react";
import { useState } from "react";

import { Button } from "./button";

type DeleteButtonProps = {
  itemName: string;
  label?: string;
  variant?: "outline" | "ghost";
  disabled?: boolean;
  /** Render only the trash icon, keeping the label as the accessible name. */
  iconOnly?: boolean;
  /** Submit button for a surrounding form instead of a callback button. */
  type?: "button" | "submit";
  /** Callback mode: confirm, then run instead of submitting a delete form. */
  onConfirm?: () => void | Promise<void>;
};

/**
 * Confirm-then-delete button. Callback mode runs `onConfirm` after confirmation; submit mode
 * lets the host form handle the request.
 */
export function DeleteButton({
  itemName,
  label = "Delete",
  variant = "outline",
  disabled,
  iconOnly = false,
  type = "button",
  onConfirm,
}: DeleteButtonProps) {
  const [busy, setBusy] = useState(false);
  if (onConfirm) {
    return (
      <Button
        aria-label={busy ? "Deleting…" : label}
        title={busy ? "Deleting…" : label}
        type="button"
        variant={variant}
        size={iconOnly ? "icon" : "sm"}
        className="rounded-lg"
        disabled={disabled || busy}
        onClick={() => {
          if (!confirm(`Delete "${itemName}"?`)) return;
          const result = onConfirm();
          if (result instanceof Promise) {
            setBusy(true);
            result.finally(() => setBusy(false));
          }
        }}
      >
        <Trash2 aria-hidden className={iconOnly ? "size-4" : "mr-2 size-4"} />
        {iconOnly ? null : busy ? "Deleting…" : label}
      </Button>
    );
  }
  return (
    <Button
      aria-label={label}
      title={label}
      type={type}
      variant={variant}
      size={iconOnly ? "icon" : "sm"}
      className="rounded-lg"
      disabled={disabled}
    >
      <Trash2 aria-hidden className={iconOnly ? "size-4" : "mr-2 size-4"} />
      {iconOnly ? null : label}
    </Button>
  );
}
