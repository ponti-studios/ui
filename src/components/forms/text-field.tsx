"use client";

import * as React from "react";

import { cn } from "../../lib/utils";
import { Input } from "./input";
import { Label } from "./label";
import type { TextFieldBaseProps, TextFieldType } from "./text-field.types";

interface TextFieldProps extends Omit<React.ComponentProps<"input">, "type">, TextFieldBaseProps {
  type?: TextFieldType | undefined;
}

/**
 * TextField — composed input with label, helper text, and error state.
 * Replaces raw `<input>` + `<label>` + error span patterns in feature code.
 */
function TextField({
  id,
  label,
  helpText,
  error,
  warning,
  className,
  disabled,
  type = "text",
  ...inputProps
}: TextFieldProps) {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;
  const descriptionId = `${inputId}-description`;
  const errorId = `${inputId}-error`;
  const warningId = `${inputId}-warning`;

  if (!label && !helpText && !error && !warning) {
    return (
      <Input
        id={inputId}
        className={cn("h-10 rounded-lg", className)}
        disabled={disabled}
        type={type}
        {...inputProps}
      />
    );
  }

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <Label htmlFor={inputId}>
          {label}
          {inputProps.required ? (
            <>
              <span aria-hidden="true" className="text-destructive-text ml-1 font-semibold">
                *
              </span>
              <span className="sr-only"> (required)</span>
            </>
          ) : null}
        </Label>
      )}
      <Input
        id={inputId}
        className={cn("h-10 rounded-lg", className)}
        disabled={disabled}
        type={type}
        aria-describedby={
          error ? errorId : warning ? warningId : helpText ? descriptionId : undefined
        }
        aria-invalid={error ? true : undefined}
        warning={!error && Boolean(warning)}
        {...inputProps}
      />
      {error ? (
        <p id={errorId} role="alert" className="text-destructive-text text-[13px]">
          {error}
        </p>
      ) : warning ? (
        <p id={warningId} className="text-warning-text text-[13px]">
          {warning}
        </p>
      ) : helpText ? (
        <p id={descriptionId} className="text-muted-foreground text-[13px]">
          {helpText}
        </p>
      ) : null}
    </div>
  );
}

export { TextField, type TextFieldProps };
