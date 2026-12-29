"use client";

import { cn } from "../../lib/utils";
import { AmountInput, type AmountInputProps } from "./amount-input";

export type AmountFieldProps = AmountInputProps & {
  /** A word under the number, like "spend". */
  caption?: string;
};

/** The one number a dialog is about, set large with no box around it and a caption under it. */
export function AmountField({ caption, className, ...input }: AmountFieldProps) {
  return (
    <div className={cn("text-center", className)}>
      <AmountInput {...input} />
      {caption ? <p className="text-muted-foreground text-xs">{caption}</p> : null}
    </div>
  );
}
