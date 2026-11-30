import { SELECTED_PLAN, SIGNUP_TEXT } from "@/lib/constants";
import { formatPlanDetails } from "@zimple/shared";

/** Glass box showing the plan picked before sign-up. */
export function PlanSummary() {
  return (
    <section className="mb-4 flex flex-col gap-2 rounded-2xl border border-white/25 bg-white/15 px-4 py-2.5 shadow-lg backdrop-blur-md">
      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
        <span className="relative flex size-2.5">
          <span className="absolute inset-0 animate-ping rounded-full bg-cyan-300 opacity-75" />
          <span className="relative size-2.5 rounded-full bg-cyan-200" />
        </span>
        <p className="text-sm leading-5 tracking-[0.35px] text-white">
          <span className="font-bold">{SELECTED_PLAN.name}</span>{" "}
          <span className="text-cyan-100">
            — {formatPlanDetails(SELECTED_PLAN)}
          </span>
        </p>
        <span className="rounded-full border border-emerald-300/30 bg-emerald-400/30 px-2 text-[11px] leading-5 font-semibold text-emerald-100">
          {SELECTED_PLAN.trialDays}
          {SIGNUP_TEXT.freeTrialSuffix}
        </span>
      </div>
      <button type="button" className="self-start text-xs leading-4 font-semibold text-cyan-200 underline">
        {SIGNUP_TEXT.changePlan}
      </button>
    </section>
  );
}
