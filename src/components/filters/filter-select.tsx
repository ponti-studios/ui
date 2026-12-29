"use client";

import { cn } from "../../lib/utils";
import { SelectField } from "../forms/form-field";

export interface FilterSelectOption {
  value: string;
  label: string;
}

export interface FilterSelectProps {
  value: string | null;
  onChange: (value: string | null) => void;
  options: FilterSelectOption[];
  label: string;
  placeholder?: string;
  disabled?: boolean;
  isLoading?: boolean;
  emptyLabel?: string;
  className?: string;
  id?: string;
}

export function FilterSelect({
  label,
  value,
  options,
  onChange,
  placeholder = "All",
  disabled = false,
  isLoading = false,
  emptyLabel,
  className,
  id,
}: FilterSelectProps) {
  return (
    <SelectField
      className={cn("min-w-36", className)}
      disabled={disabled}
      emptyLabel={emptyLabel}
      id={id}
      isLoading={isLoading}
      label={label}
      name=""
      onChange={(next) => onChange(next === "" ? null : next)}
      options={[{ value: "", label: placeholder }, ...options]}
      placeholder={placeholder}
      value={value ?? ""}
    />
  );
}
