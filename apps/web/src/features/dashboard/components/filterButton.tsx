import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";

/** Dropdown-style filter: icon, small label, value and a chevron. */
export function FilterButton({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <button type="button" className="flex items-center gap-1 rounded-lg bg-secondary px-3 py-1.5 text-left hover:bg-muted">
      {icon}
      <span className="flex flex-col">
        <span className="text-label font-medium text-muted-foreground">{label}</span>
        <span className="font-heading text-[15px] leading-[18.75px] font-semibold text-foreground">{value}</span>
      </span>
      <ChevronDown aria-hidden className="ml-1 size-3.5 text-muted-foreground" />
    </button>
  );
}
