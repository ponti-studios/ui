"use client";

import { useId, useMemo } from "react";

import { cn } from "../../lib/utils";
import { useUiText } from "../../translations/ui-provider";
import { Spinner } from "../feedback/spinner";
import { Label } from "../forms/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../forms/select";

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
  const localizedEmptyLabel = useUiText("filterSelect.empty", "No options available");
  const resolvedEmptyLabel = emptyLabel ?? localizedEmptyLabel;
  const generatedId = useId();
  const selectId = id ?? generatedId;
  const items = useMemo(
    () => [{ value: null, label: placeholder }, ...options],
    [options, placeholder],
  );

  return (
    <div className={cn("space-y-2 min-w-36", className)}>
      <Label htmlFor={selectId}>{label}</Label>
      <Select value={value} onValueChange={onChange} items={items}>
        <SelectTrigger id={selectId} disabled={disabled} aria-label={label} className="w-full">
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent className="bg-background max-h-[250px] min-w-36 overflow-y-auto">
          <SelectItem>{placeholder}</SelectItem>
          {isLoading ? (
            <Spinner presentation="centered" size="sm" />
          ) : options.length === 0 ? (
            <div className="text-muted-foreground px-2 py-1.5 text-sm">{resolvedEmptyLabel}</div>
          ) : (
            options.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))
          )}
        </SelectContent>
      </Select>
    </div>
  );
}
