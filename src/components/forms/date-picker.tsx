"use client";

import { CalendarIcon } from "lucide-react";
import { useId, useRef, useState } from "react";
import type { ChangeEvent, InputHTMLAttributes, RefObject } from "react";

import { cn } from "../../lib/utils";
import { useUiText } from "../../translations/ui-provider";
import { formatDateInput } from "./date-utils";

export interface DateRangeValue {
  from?: Date | string | null;
  to?: Date | string | null;
}

interface DatePickerBaseProps {
  label?: string;
  helpText?: string;
  error?: string;
  id?: string;
  disabled?: boolean;
  required?: boolean;
  className?: string;
  /** Earliest selectable date, "YYYY-MM-DD". */
  min?: string;
  /** Latest selectable date, "YYYY-MM-DD". */
  max?: string;
}

export interface SingleDatePickerProps extends DatePickerBaseProps {
  mode?: "single";
  /** Form field name — the native input submits "YYYY-MM-DD". */
  name?: string;
  value?: Date | string | null;
  defaultValue?: Date | string | null;
  onValueChange?: (value: string | null) => void;
}

export interface RangeDatePickerProps extends DatePickerBaseProps {
  mode: "range";
  /** Form field name for the range start — submits "YYYY-MM-DD". */
  startName?: string;
  /** Form field name for the range end — submits "YYYY-MM-DD". */
  endName?: string;
  value?: DateRangeValue;
  defaultValue?: DateRangeValue;
  onValueChange?: (value: { from: string | null; to: string | null }) => void;
  fromLabel?: string;
  toLabel?: string;
}

export type DatePickerProps = SingleDatePickerProps | RangeDatePickerProps;

const LABEL_CLASS =
  "text-muted-foreground font-mono text-[11px] leading-4 font-normal tracking-[0.12em] uppercase";
const REQUIRED_CLASS = "after:text-destructive-text after:ml-0.5 after:content-['*']";
// The whole field is one bordered line, so the box carries focus, error and disabled looks.
const FIELD_CLASS =
  "bg-background border-input flex min-h-10 w-full min-w-0 items-center gap-2 rounded-xl border pr-0.5 pl-3 transition-colors " +
  "focus-within:ring-ring focus-within:ring-2 focus-within:ring-offset-2 " +
  "has-[input:disabled]:opacity-50 has-[input[aria-invalid=true]]:border-destructive";
// A date input ignores text-align, so it is sized to its text (in em, so it follows the font).
const INPUT_CLASS =
  "text-foreground w-[6em] min-w-0 shrink-0 appearance-none bg-transparent text-sm tabular-nums outline-none " +
  "[&::-webkit-calendar-picker-indicator]:hidden disabled:cursor-not-allowed";

/**
 * DatePickerIcon — the brand calendar glyph. The browser's own picker
 * indicator is hidden, so this is the visible affordance: clicking it calls
 * the input's `showPicker()` (falling back to focus, which opens the native
 * picker on iOS). It is not a tab stop because the input itself is the
 * keyboard users can reach the visible affordance independently.
 */
function DatePickerIcon({
  inputRef,
  disabled,
  ariaLabel,
}: {
  inputRef: RefObject<HTMLInputElement | null>;
  disabled?: boolean;
  ariaLabel: string;
}) {
  return (
    <button
      type="button"
      data-slot="date-picker-icon"
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={() => {
        const input = inputRef.current;
        if (!input) return;
        try {
          input.showPicker?.();
        } catch {
          input.focus();
        }
      }}
      className="text-muted-foreground hover:text-foreground focus-visible:outline-ring -my-px -ml-2.5 flex h-9 w-8 shrink-0 items-center justify-center rounded-lg focus-visible:outline-2 focus-visible:-outline-offset-2 disabled:pointer-events-none"
    >
      <CalendarIcon className="size-4" aria-hidden />
    </button>
  );
}

/** One line: the label on the left, the date and its calendar button on the right. */
function DateLine({
  label,
  iconLabel,
  inputRef,
  required,
  ...input
}: InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  iconLabel: string;
  inputRef: RefObject<HTMLInputElement | null>;
}) {
  return (
    <div data-slot="date-picker-field" className={FIELD_CLASS}>
      {label ? (
        <label
          htmlFor={input.id}
          className={cn(
            "text-muted-foreground min-w-0 flex-1 truncate text-sm",
            required && REQUIRED_CLASS,
          )}
        >
          {label}
        </label>
      ) : null}
      <input
        {...input}
        ref={inputRef}
        type="date"
        required={required}
        className={cn(INPUT_CLASS, !label && "mr-auto")}
      />
      <DatePickerIcon inputRef={inputRef} disabled={input.disabled} ariaLabel={iconLabel} />
    </div>
  );
}

function SingleDatePicker({
  id,
  name,
  label,
  helpText,
  error,
  className,
  disabled,
  required,
  min,
  max,
  value: controlledValue,
  defaultValue,
  onValueChange,
}: SingleDatePickerProps) {
  const openDatePickerLabel = useUiText("datePicker.open", "Open date picker");
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const descriptionId = `${inputId}-description`;
  const errorId = `${inputId}-error`;
  const inputRef = useRef<HTMLInputElement>(null);
  const isControlled = controlledValue !== undefined;
  const [internalValue, setInternalValue] = useState<string>(() =>
    formatDateInput(isControlled ? controlledValue : defaultValue),
  );
  const inputValue = (isControlled ? formatDateInput(controlledValue) : internalValue) || "";

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const next = event.target.value || null;
    if (!isControlled) setInternalValue(next ?? "");
    onValueChange?.(next);
  }

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <DateLine
        label={label}
        iconLabel={openDatePickerLabel}
        inputRef={inputRef}
        id={inputId}
        name={name}
        value={isControlled ? inputValue : undefined}
        defaultValue={isControlled ? undefined : inputValue}
        onChange={handleChange}
        disabled={disabled}
        required={required}
        min={min}
        max={max}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : helpText ? descriptionId : undefined}
      />
      {error ? (
        <p id={errorId} role="alert" className="text-destructive-text text-sm">
          {error}
        </p>
      ) : helpText ? (
        <p id={descriptionId} className="text-muted-foreground text-sm">
          {helpText}
        </p>
      ) : null}
    </div>
  );
}

function RangeDatePicker({
  id,
  label,
  helpText,
  error,
  className,
  disabled,
  required,
  min,
  max,
  startName,
  endName,
  value: controlledValue,
  defaultValue,
  onValueChange,
  fromLabel = "From",
  toLabel = "To",
}: RangeDatePickerProps) {
  const generatedId = useId();
  const startId = id ?? generatedId;
  const endId = `${startId}-to`;
  const descriptionId = `${startId}-description`;
  const errorId = `${startId}-error`;
  const startRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLInputElement>(null);
  const isControlled = controlledValue !== undefined;
  const [internal, setInternal] = useState<{ from: string; to: string }>(() => {
    const initial = (isControlled ? controlledValue : defaultValue) as DateRangeValue | undefined;
    return { from: formatDateInput(initial?.from), to: formatDateInput(initial?.to) };
  });
  const from = (isControlled ? formatDateInput(controlledValue?.from) : internal.from) || "";
  const to = (isControlled ? formatDateInput(controlledValue?.to) : internal.to) || "";

  function handleChange(which: "from" | "to") {
    return (event: ChangeEvent<HTMLInputElement>) => {
      const nextValue = event.target.value || null;
      const next = which === "from" ? { from: nextValue, to } : { from, to: nextValue };
      if (!isControlled) setInternal({ from: next.from ?? "", to: next.to ?? "" });
      onValueChange?.({ from: next.from, to: next.to });
    };
  }

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      {label ? <span className={cn(LABEL_CLASS, required && REQUIRED_CLASS)}>{label}</span> : null}
      <div className="grid gap-3 sm:grid-cols-2">
        <DateLine
          label={fromLabel}
          iconLabel={fromLabel}
          inputRef={startRef}
          id={startId}
          name={startName}
          value={isControlled ? from : undefined}
          defaultValue={isControlled ? undefined : from}
          onChange={handleChange("from")}
          disabled={disabled}
          required={required}
          min={min}
          max={to || max || undefined}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : helpText ? descriptionId : undefined}
        />
        <DateLine
          label={toLabel}
          iconLabel={toLabel}
          inputRef={endRef}
          id={endId}
          name={endName}
          value={isControlled ? to : undefined}
          defaultValue={isControlled ? undefined : to}
          onChange={handleChange("to")}
          disabled={disabled}
          required={required}
          min={from || min || undefined}
          max={max}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : helpText ? descriptionId : undefined}
        />
      </div>
      {error ? (
        <p id={errorId} role="alert" className="text-destructive-text text-sm">
          {error}
        </p>
      ) : helpText ? (
        <p id={descriptionId} className="text-muted-foreground text-sm">
          {helpText}
        </p>
      ) : null}
    </div>
  );
}

/**
 * DatePicker — native date inputs styled to the design system. The browser
 * owns the picker UI (calendar on desktop, wheel on iOS, etc.) so there is no
 * popover, calendar grid, or positioning layer in the bundle. Both a single
 * date (`name`) and a range (`startName` + `endName`) are supported; the
 * native inputs submit "YYYY-MM-DD" local date strings directly.
 *
 * @example
 * <DatePicker name="startDate" defaultValue="2020-01-15" label="Start date" />
 * <DatePicker
 *   mode="range"
 *   startName="startDate"
 *   endName="endDate"
 *   defaultValue={{ from: "2020-01-15", to: "2020-06-30" }}
 *   label="Active period"
 * />
 */
function DatePicker(props: DatePickerProps) {
  if (props.mode === "range") {
    return <RangeDatePicker {...props} />;
  }
  return <SingleDatePicker {...props} />;
}

export { DatePicker };
