import { SELECTED_PLAN, SIGNUP_TEXT } from "@/lib/constants";
import { formatPlanDetails } from "@zimple/shared";

/** Glass box showing the plan picked before sign-up. */
export function PlanSummary() {
  return (
    <section className="mx-4 mb-4 flex flex-col gap-1.5 rounded-2xl border border-white/25 bg-white/15 p-[15px] shadow-sm backdrop-blur-md">
      <div className="flex flex-wrap items-center gap-x-2 gap-y-2">
        <span aria-hidden className="size-2 rounded-full bg-teal-300" />
        <p className="text-sm leading-5 font-semibold text-white">{SELECTED_PLAN.name}</p>
        <p className="text-xs leading-4 text-white/80">— {formatPlanDetails(SELECTED_PLAN)}</p>
        <span className="rounded-full border border-white/30 bg-white/25 px-[9px] py-[3px] text-[10px] leading-4 font-semibold text-white">
          {SELECTED_PLAN.trialDays}
          {SIGNUP_TEXT.freeTrialSuffix}
        </span>
      </div>
      <button
        type="button"
        className="self-start pl-4 text-xs leading-4 font-medium text-white/80 underline decoration-white/50 hover:text-white"
      >
        {SIGNUP_TEXT.changePlan}
      </button>
    </section>
  );
}
