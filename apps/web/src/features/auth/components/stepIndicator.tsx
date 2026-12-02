import { Check } from "lucide-react";
import type { StepStatus } from "@zimple/shared";
import { cn } from "@/lib/utils/cn";

type StepIndicatorProps = { number: number; label: string; status: StepStatus };

const circleStyles: Record<StepStatus, string> = {
  done: "bg-teal-400 text-white shadow-sm",
  active: "bg-white font-bold text-teal-700 shadow-sm ring-2 ring-white/50",
  upcoming: "bg-white/20 font-medium text-white/60",
};

const labelStyles: Record<StepStatus, string> = {
  done: "font-semibold text-white/90",
  active: "font-bold text-white",
  upcoming: "font-medium text-white/60",
};

/** One step in the sign-up stepper: a tick when done, otherwise its number. */
export function StepIndicator({ number, label, status }: StepIndicatorProps) {
  return (
    <div className="flex items-center gap-1.5" aria-current={status === "active" ? "step" : undefined}>
      <span className={cn("flex size-5 items-center justify-center rounded-full text-[11px]", circleStyles[status])}>
        {status === "done" ? <Check aria-hidden strokeWidth={3} className="size-3" /> : number}
      </span>
      <span className={cn("text-xs leading-4", labelStyles[status])}>{label}</span>
    </div>
  );
}
