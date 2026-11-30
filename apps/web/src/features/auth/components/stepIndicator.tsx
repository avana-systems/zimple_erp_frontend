import { cn } from "@/lib/utils/cn";

type StepIndicatorProps = { number: number; label: string; active: boolean };

/** One numbered step in the sign-up stepper. */
export function StepIndicator({ number, label, active }: StepIndicatorProps) {
  return (
    <div className="flex items-center gap-1.5" aria-current={active ? "step" : undefined}>
      <span
        className={cn(
          "flex size-5 items-center justify-center rounded-full text-[11px]",
          active ? "bg-white font-bold text-teal-700 shadow-sm" : "bg-white/20 font-medium text-white/60",
        )}
      >
        {number}
      </span>
      <span className={cn("text-xs leading-4", active ? "font-bold text-white" : "font-medium text-white/60")}>
        {label}
      </span>
    </div>
  );
}
