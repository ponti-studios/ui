"use client";

import * as React from "react";

import { cn } from "../../lib/utils";
import { Input } from "./input";
import type { TextFieldBaseProps, TextFieldType } from "./text-field.types";

interface TextFieldProps extends Omit<React.ComponentProps<"input">, "type">, TextFieldBaseProps {
  type?: TextFieldType | undefined;
}

/**
 * TextField — composed input with label, helper text, and error state.
 * Replaces raw `<input>` + `<label>` + error span patterns in feature code.
 *
 * @example
 * <TextField label="Email" type="email" error={errors.email?.message} />
 * <TextField label="Search" type="search" helpText="Press Enter to search" />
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
      <Input id={inputId} className={className} disabled={disabled} type={type} {...inputProps} />
    );
  }

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={inputId} className="text-foreground text-sm font-medium">
          {label}
          {inputProps.required ? (
            <>
              <span aria-hidden="true" className="text-destructive-text ml-1 font-semibold">
                *
              </span>
              <span className="sr-only"> (required)</span>
            </>
          ) : null}
        </label>
      )}
      <Input
        id={inputId}
        className={className}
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
        <p id={errorId} role="alert" className="text-destructive-text text-sm">
          {error}
        </p>
      ) : warning ? (
        <p id={warningId} className="text-warning-text text-sm">
          {warning}
        </p>
      ) : helpText ? (
        <p id={descriptionId} className="text-muted-foreground text-sm">
          {helpText}
        </p>
      ) : null}
    </div>
  );
}

export { TextField, type TextFieldProps };
