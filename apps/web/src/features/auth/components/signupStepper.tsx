import { Fragment } from "react";
import { SIGNUP_STEPS, SIGNUP_TEXT } from "@/lib/constants";
import { getStepProgress, getStepStatus } from "@zimple/shared";
import { StepIndicator } from "./stepIndicator";

/** Steps with a progress line between them; `current` is 0-based. */
export function SignupStepper({ current }: { current: number }) {
  const progress = getStepProgress(current, SIGNUP_STEPS.length);

  return (
    <nav aria-label={SIGNUP_TEXT.steps} className="mb-5 flex items-center px-2">
      {SIGNUP_STEPS.map((label, index) => (
        <Fragment key={label}>
          {index > 0 && (
            <div className="flex-1 px-3">
              <div className="h-0.5 rounded-full bg-white/30">
                <div className="h-full rounded-full bg-white" style={{ width: `${progress}%` }} />
              </div>
            </div>
          )}
          <StepIndicator number={index + 1} label={label} status={getStepStatus(index, current)} />
        </Fragment>
      ))}
    </nav>
  );
}
