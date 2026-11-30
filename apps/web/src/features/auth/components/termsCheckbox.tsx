import type { CreateAccountInput } from "@zimple/shared";
import { FormCheckbox } from "@/components/form/formCheckbox";
import { APP_NAME, SIGNUP_TEXT } from "@/lib/constants";

/** Terms of Service / Privacy Policy agreement, connected to the Create Account form. */
export function TermsCheckbox() {
  return (
    <FormCheckbox<CreateAccountInput> name="acceptTerms" className="pt-2 pb-4">
      <span className="text-[11px] leading-[17.88px] text-slate-500">
        {SIGNUP_TEXT.termsIntro} {APP_NAME}{" "}
        <a href="#" className="text-teal-600 hover:underline">
          {SIGNUP_TEXT.termsOfService}
        </a>
        ,{" "}
        <a href="#" className="text-teal-600 hover:underline">
          {SIGNUP_TEXT.privacyPolicy}
        </a>
        , {SIGNUP_TEXT.termsConsent}
      </span>
    </FormCheckbox>
  );
}
