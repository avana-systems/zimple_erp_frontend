import { Fragment } from "react";
import { SIGNUP_STEPS, SIGNUP_TEXT } from "@/lib/constants";
import { getStepStatus } from "@zimple/shared";
import { StepIndicator } from "./stepIndicator";

/** Steps spread across the width with a short divider between them; `current` is 0-based. */
export function SignupStepper({ current }: { current: number }) {
  return (
    <nav aria-label={SIGNUP_TEXT.steps} className="mx-4 mb-4 flex items-center justify-between px-2">
      {SIGNUP_STEPS.map((label, index) => (
        <Fragment key={label}>
          {index > 0 && <div aria-hidden className="h-0.5 w-10 shrink-0 bg-teal-300/40" />}
          <StepIndicator number={index + 1} label={label} status={getStepStatus(index, current)} />
        </Fragment>
      ))}
    </nav>
  );
}
