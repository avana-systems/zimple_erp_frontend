import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";

type FilterButtonProps = { icon: ReactNode; label: string; value: string; children: ReactNode };

/** Dropdown-style filter: icon, small label, value and a chevron. `children` is the invisible native control laid over it. */
export function FilterButton({ icon, label, value, children }: FilterButtonProps) {
  return (
    <label className="relative flex cursor-pointer items-center gap-1 rounded-lg bg-secondary px-3 py-1.5 text-left focus-within:ring-2 focus-within:ring-primary hover:bg-muted">
      {icon}
      <span className="flex flex-col">
        <span className="text-label font-medium text-muted-foreground">{label}</span>
        <span className="font-heading text-[15px] leading-[18.75px] font-semibold text-foreground">{value}</span>
      </span>
      <ChevronDown aria-hidden className="ml-1 size-3.5 text-muted-foreground" />
      {children}
    </label>
  );
}
