import mark from "../../assets/hominem-mark.webp";
import { cn } from "../../lib/utils";

export interface BrandMarkProps {
  className?: string;
  /** Accessible name for the logo. */
  label?: string;
}

/** The studio's die-cut head, ready to sit in a nav bar. */
export function BrandMark({ className, label = "Hominem" }: BrandMarkProps) {
  return (
    <img
      src={mark}
      alt={label}
      draggable={false}
      className={cn("h-8 w-auto select-none", className)}
    />
  );
}
