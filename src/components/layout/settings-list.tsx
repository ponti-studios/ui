"use client";

import type { ReactNode } from "react";

import { cn } from "../../lib/utils";

/** One quiet grouped list of fixed-height rows. Everything that bends an answer lives in one. */
export function SettingsList({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("divide-border/60 bg-muted divide-y overflow-hidden rounded-xl", className)}>
      {children}
    </div>
  );
}

const rowClass = "flex h-12 items-center justify-between gap-3 px-3.5";

type SettingsRowProps = {
  /** Left side. Omit it for a row that is only its children. */
  label?: ReactNode;
  /** Right side: a value, a control or a tap target. */
  children?: ReactNode;
  className?: string;
};

export function SettingsRow({ label, children, className }: SettingsRowProps) {
  return (
    <div className={cn(rowClass, className)}>
      {label ? <span className="text-foreground min-w-0 truncate text-[15px]">{label}</span> : null}
      {children}
    </div>
  );
}

/** A row that is one big tap target, like "Add cap". */
export function SettingsAction({
  icon,
  children,
  onClick,
  disabled,
}: {
  icon?: ReactNode;
  children: ReactNode;
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      className={cn(rowClass, "text-muted-foreground w-full justify-start text-[15px]")}
      disabled={disabled}
      onClick={onClick}
      type="button"
    >
      {icon}
      {children}
    </button>
  );
}
