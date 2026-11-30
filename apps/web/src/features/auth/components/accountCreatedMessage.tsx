import { SIGNUP_STEPS, SIGNUP_TEXT } from "@/lib/constants";

/** Shown after step 1 is valid, until step 2 exists. */
export function AccountCreatedMessage({ name }: { name: string }) {
  return (
    <div role="status" className="rounded-lg bg-teal-50 p-4 text-sm text-teal-700">
      {SIGNUP_TEXT.accountCreatedFor} <strong>{name}</strong>. {SIGNUP_STEPS[1]} {SIGNUP_TEXT.nextStepComing}
    </div>
  );
}
