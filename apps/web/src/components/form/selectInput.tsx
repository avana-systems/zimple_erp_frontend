import type { ComponentProps } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils/cn";

type SelectOption = { value: string; label: string };

type SelectInputProps = ComponentProps<"select"> & {
  options: readonly SelectOption[];
  variant?: "default" | "compact" | "underline";
};

const variants = {
  default:
    "w-full border-b border-gray-500 bg-slate-50/50 px-3 py-2 text-base leading-6 text-slate-800 focus:border-teal-600",
  underline:
    "w-full border-b border-slate-300 bg-transparent pt-[5.6px] pr-6 pb-[8.2px] pl-0 text-sm leading-5 font-medium text-slate-700 focus:border-teal-600",
  compact:
    "border-b border-emerald-100 bg-transparent py-[9px] pr-6 pl-0.5 text-xs leading-4 font-semibold text-slate-700 focus:border-teal-600",
};

/** Native select with a chevron, in the full-width or compact (calling code) style. */
export function SelectInput({ options, variant = "default", className, ...props }: SelectInputProps) {
  return (
    <div className={cn("relative", variant === "compact" && "shrink-0")}>
      <select className={cn("appearance-none outline-none", variants[variant], className)} {...props}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown
        aria-hidden
        className={cn(
          "pointer-events-none absolute text-slate-500",
          variant === "compact" && "right-0.5 bottom-2.5 size-3.5",
          variant === "default" && "top-1/2 right-3 size-4 -translate-y-1/2",
          variant === "underline" && "top-1/2 right-0.5 size-4 -translate-y-1/2",
        )}
      />
    </div>
  );
}
