"use client";

import { Select as BaseSelect } from "@base-ui/react/select";
import { Check, ChevronDown } from "lucide-react";
import { useCallback, useId, useState } from "react";
import type { ReactNode } from "react";

import { listHeadingClass } from "../data-display/lists";
import { Spinner } from "../feedback/spinner";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "../overlays/sheet";
import { cn } from "../../lib/utils";
import { Label } from "./label";

/** Minimal field contract for controlled inputs. */
export type FieldBinding = {
  value: string;
  name: string;
  onChange: (value: string) => void;
  onBlur: () => void;
};

type FieldProps = {
  label: string;
  /** Control id; generated when omitted. */
  id?: string;
  hint?: string;
  error?: string | null;
  /** Visually hide the label while keeping it programmatically associated. */
  labelHidden?: boolean;
  labelClassName?: string;
  children: (id: string) => ReactNode;
  className?: string;
};

/**
 * Label + control + hint/error composition. Every form in routes and
 * modules must go through this instead of bare `<label>` grids, so
 * labeling, spacing, and error display stay uniform.
 */
export function Field({
  label,
  id: idProp,
  hint,
  error,
  labelHidden,
  labelClassName,
  children,
  className,
}: FieldProps) {
  const generatedId = useId();
  const id = idProp ?? generatedId;
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  return (
    <div className={cn("grid gap-1.5", className)}>
      <Label htmlFor={id} className={labelHidden ? "sr-only" : labelClassName}>
        {label}
      </Label>
      {children(id)}
      {hint && !error ? (
        <p id={hintId} className="text-muted-foreground text-[13px]">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} role="alert" className="text-destructive-text text-[13px]">
          {error}
        </p>
      ) : null}
    </div>
  );
}

type SelectFieldProps = {
  label: string;
  name: string;
  /** Trigger id; generated when omitted. */
  id?: string;
  disabled?: boolean;
  isLoading?: boolean;
  emptyLabel?: string;
  defaultValue?: string;
  value?: string;
  onChange?: (value: string) => void;
  required?: boolean;
  placeholder?: string;
  options: readonly { value: string; label: string }[];
  hint?: string;
  error?: string | null;
  className?: string;
  controlClassName?: string;
  labelHidden?: boolean;
};

/** Labeled Base UI select with shared styling and accessible popup behavior. */
export function SelectField({
  label,
  name,
  id: idProp,
  disabled,
  isLoading = false,
  emptyLabel = "No options available",
  defaultValue = "",
  value,
  onChange,
  required,
  placeholder = "Choose…",
  options,
  hint,
  error,
  className,
  controlClassName,
  labelHidden,
}: SelectFieldProps) {
  const [portalContainer, setPortalContainer] = useState<HTMLElement | null>(null);
  const setTriggerRef = useCallback((node: HTMLButtonElement | null) => {
    setPortalContainer(node?.closest<HTMLElement>('[role="dialog"]') ?? null);
  }, []);

  return (
    <Field
      id={idProp}
      label={label}
      hint={hint}
      error={error}
      labelHidden={labelHidden}
      className={cn("flex flex-col gap-1.5", className)}
    >
      {(id) => (
        <BaseSelect.Root
          modal={false}
          name={name}
          required={required}
          disabled={disabled}
          items={options}
          value={value === undefined ? undefined : value || null}
          defaultValue={value === undefined ? defaultValue || null : undefined}
          onValueChange={(nextValue) => onChange?.(nextValue ?? "")}
        >
          <BaseSelect.Trigger
            ref={setTriggerRef}
            id={id}
            disabled={disabled}
            aria-label={label}
            aria-invalid={error ? true : undefined}
            className={cn(
              "font-mono flex h-10 w-full items-center justify-between gap-3 rounded-lg border border-border bg-background px-3 text-left text-sm text-foreground outline-none transition-colors focus-visible:border-sky-400 focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-sky-400 data-placeholder:text-muted-foreground",
              controlClassName,
            )}
          >
            <BaseSelect.Value placeholder={placeholder} />
            <BaseSelect.Icon>
              <ChevronDown aria-hidden className="text-muted-foreground size-4" />
            </BaseSelect.Icon>
          </BaseSelect.Trigger>
          <BaseSelect.Portal container={portalContainer ?? undefined}>
            <BaseSelect.Positioner
              alignItemWithTrigger={false}
              sideOffset={4}
              className="z-50 outline-none"
            >
              <BaseSelect.Popup className="bg-popover text-popover-foreground border-border data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95 max-h-(--available-height) min-w-(--anchor-width) origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-lg border p-1 shadow-md outline-none">
                <BaseSelect.List>
                  {isLoading ? (
                    <Spinner
                      className="py-2"
                      label="Loading options"
                      presentation="centered"
                      size="sm"
                    />
                  ) : options.length === 0 ? (
                    <div className="text-muted-foreground px-2 py-1.5 text-sm">{emptyLabel}</div>
                  ) : (
                    options.map((option) => (
                      <BaseSelect.Item
                        key={option.value}
                        value={option.value}
                        className="data-highlighted:bg-muted data-disabled:pointer-events-none data-disabled:opacity-50 relative flex min-h-10 w-full cursor-default items-center rounded-md py-2 pr-9 pl-3 text-sm outline-none"
                      >
                        <BaseSelect.ItemText>{option.label}</BaseSelect.ItemText>
                        <BaseSelect.ItemIndicator className="absolute right-3 inline-flex items-center justify-center">
                          <Check aria-hidden className="size-4" />
                        </BaseSelect.ItemIndicator>
                      </BaseSelect.Item>
                    ))
                  )}
                </BaseSelect.List>
              </BaseSelect.Popup>
            </BaseSelect.Positioner>
          </BaseSelect.Portal>
        </BaseSelect.Root>
      )}
    </Field>
  );
}

type SheetOption = {
  value: string;
  label: string;
  /** Heading the option sits under. Options sharing one must be next to each other. */
  group?: string;
  /** Icon before the label. */
  leading?: ReactNode;
};

type OptionSheetProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  options: readonly SheetOption[];
  /** The current choice gets a check. Omit when there isn't one (e.g. several rows at once). */
  value?: string;
  /** Adds a first row that clears the choice (value ''), e.g. "Uncategorized". */
  clearLabel?: string;
  /** Icon for the clearing row. */
  clearLeading?: ReactNode;
  /** Pinned under the list, e.g. a link to manage the options. */
  footer?: ReactNode;
  /** Called with the picked value; the sheet closes itself afterwards. */
  onChoose: (value: string) => void;
};

/**
 * The bottom sheet behind every picker: a list of options in a dialog pinned
 * to the bottom edge, centered on desktop. Controlled, so a row or a toolbar
 * can open it without a trigger button of its own.
 */
export function OptionSheet({
  open,
  onOpenChange,
  title,
  options,
  value,
  clearLabel,
  clearLeading,
  footer,
  onChoose,
}: OptionSheetProps) {
  const rows: readonly SheetOption[] = clearLabel
    ? [{ value: "", label: clearLabel, leading: clearLeading }, ...options]
    : options;
  const sections: { group?: string; rows: SheetOption[] }[] = [];
  for (const row of rows) {
    const last = sections[sections.length - 1];
    if (last && last.group === row.group) last.rows.push(row);
    else sections.push({ group: row.group, rows: [row] });
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      {/* The sheet is itself a list card: same corners, header row and rows. */}
      <SheetContent data-bottom-sheet="" closeClassName="top-1.5 right-2 md:top-1.5 md:right-3">
        <SheetHeader className="border-border min-h-12 justify-center border-b px-4 sm:px-5">
          <SheetTitle className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
            {title}
          </SheetTitle>
        </SheetHeader>
        <div
          role="listbox"
          aria-label={title}
          className="divide-border min-h-0 divide-y overflow-y-auto"
        >
          {sections.map((section) => (
            <div
              key={section.group ?? section.rows[0]?.value}
              role={section.group ? "group" : "presentation"}
              aria-label={section.group}
              className="divide-border divide-y"
            >
              {section.group ? (
                // Solid underneath so rows don't show through while it sticks.
                <div aria-hidden className="bg-card sticky top-0 z-10">
                  <p className={listHeadingClass}>{section.group}</p>
                </div>
              ) : null}
              {section.rows.map((option) => {
                const active = option.value === value;
                return (
                  <button
                    key={option.value || "__clear"}
                    type="button"
                    role="option"
                    aria-selected={active}
                    onClick={() => {
                      onChoose(option.value);
                      onOpenChange(false);
                    }}
                    className="text-foreground hover:bg-muted focus-visible:bg-muted flex min-h-12 w-full items-center gap-2 px-4 py-3 text-left font-medium outline-none transition-colors duration-150 sm:px-5"
                  >
                    {option.leading}
                    <span className="min-w-0 flex-1 truncate">{option.label}</span>
                    {active ? <Check aria-hidden className="size-4 shrink-0" /> : null}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
        {footer ? <div className="border-border border-t px-4 py-3 sm:px-5">{footer}</div> : null}
      </SheetContent>
    </Sheet>
  );
}

type SheetSelectFieldProps = Omit<SelectFieldProps, "defaultValue"> & {
  defaultValue?: string;
  /** Adds a first row that clears the choice (value ''), e.g. "Uncategorized". */
  clearLabel?: string;
  clearLeading?: ReactNode;
  options: readonly SheetOption[];
};

/**
 * Labeled picker that opens a bottom sheet instead of a popup. No anchor
 * positioning: the sheet is pinned to the bottom edge, centered on desktop.
 * A value that matches no option shows the placeholder, never the raw value.
 */
export function SheetSelectField({
  label,
  name,
  defaultValue = "",
  value,
  onChange,
  placeholder = "Choose…",
  options,
  hint,
  error,
  className,
  controlClassName,
  labelHidden,
  clearLabel,
  clearLeading,
}: SheetSelectFieldProps) {
  const [open, setOpen] = useState(false);
  const [inner, setInner] = useState(defaultValue);
  const current = value ?? inner;
  const selected = options.find((option) => option.value === current);

  const choose = (next: string) => {
    if (value === undefined) setInner(next);
    onChange?.(next);
  };

  return (
    <Field
      label={label}
      hint={hint}
      error={error}
      labelHidden={labelHidden}
      className={cn("flex flex-col gap-1.5", className)}
    >
      {(id) => (
        <>
          <input type="hidden" name={name} value={current} />
          <button
            id={id}
            type="button"
            aria-haspopup="dialog"
            aria-expanded={open}
            aria-invalid={error ? true : undefined}
            onClick={() => setOpen(true)}
            data-placeholder={selected ? undefined : ""}
            className={cn(
              "font-mono flex h-10 w-full items-center justify-between gap-3 rounded-lg border border-border bg-background px-3 text-left text-sm text-foreground outline-none transition-colors focus-visible:border-sky-400 focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-sky-400 data-placeholder:text-muted-foreground",
              controlClassName,
            )}
          >
            <span className="truncate">{selected?.label ?? placeholder}</span>
            <ChevronDown aria-hidden className="text-muted-foreground size-4 shrink-0" />
          </button>
          <OptionSheet
            open={open}
            onOpenChange={setOpen}
            title={label}
            options={options}
            value={current}
            clearLabel={clearLabel}
            clearLeading={clearLeading}
            onChoose={choose}
          />
        </>
      )}
    </Field>
  );
}
