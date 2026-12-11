"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  PASSWORD_MIN_LENGTH,
  accountCreated,
  createAccountSchema,
  selectCreatedAccount,
  toCreatedAccount,
  type CreateAccountValues,
  type CreatedAccount,
  type CreateAccountInput,
} from "@zimple/shared";
import { ErrorMessage } from "@/components/feedback/errorMessage";
import { FormCheckbox } from "@/components/form/formCheckbox";
import { FormPasswordField } from "@/components/form/formPasswordField";
import { FormSelectField } from "@/components/form/formSelectField";
import { FormTextField } from "@/components/form/formTextField";
import { GradientButton } from "@/components/form/gradientButton";
import { FieldRow } from "@/components/form/fieldRow";
import {
  COUNTRIES,
  CREATE_ACCOUNT_DEFAULTS,
  CREATE_ACCOUNT_FIELDS,
  CREATE_ACCOUNT_SUBMIT_LABEL,
  CREATE_ACCOUNT_SUBTITLE,
  ROUTES,
  SIGNUP_STEPS,
  SIGNUP_TEXT,
} from "@/lib/constants";
import { applyApiError } from "@/lib/api/applyApiError";
import { authService } from "@/services/authService";
import { tokenStorage } from "@/services/tokenStorage";
import { toSignupRequest } from "../lib/toSignupRequest";
import { useAppDispatch } from "@/store/useAppDispatch";
import { useAppSelector } from "@/store/useAppSelector";
import { AuthCard } from "./authCard";
import { PhoneField } from "./phoneField";
import { SignInPrompt } from "./signInPrompt";
import { TermsCheckbox } from "./termsCheckbox";
import { VerifyEmailStep } from "./verifyEmailStep";

type Values = CreateAccountInput;

export function CreateAccountForm() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const createdAccount = useAppSelector(selectCreatedAccount);
  const form = useForm<Values, unknown, CreateAccountValues>({
    resolver: zodResolver(createAccountSchema),
    // Coming back from step 2 keeps what was typed (except the password, which is never stored).
    defaultValues: { ...CREATE_ACCOUNT_DEFAULTS, ...createdAccount },
  });
  const whatsappSame = useWatch({ control: form.control, name: "whatsappSameAsMobile" });
  /** Set once sign-up succeeds: where the code went, how long it lasts, and what was submitted (no password). */
  const [verification, setVerification] = useState<{ email: string; expiresInMin: number; account: CreatedAccount } | null>(null);
  const serverError = form.formState.errors.root?.server?.message;

  const goToBusinessStep = (account: CreatedAccount) => {
    dispatch(accountCreated(account));
    router.push(ROUTES.setupBusiness);
  };

  // Creates the owner (unverified) and emails a code; the code step then finishes the sign-up.
  const onSubmit = async (data: CreateAccountValues) => {
    const account = toCreatedAccount(data);
    // Came back from step 2 already signed in with this email: nothing to create again.
    if (tokenStorage.getRefreshToken() && createdAccount?.email === data.email) return goToBusinessStep(account);

    try {
      const result = await authService.signup(toSignupRequest(data));
      setVerification({ email: result.email ?? data.email, expiresInMin: result.verification.expires_in_min, account });
    } catch (error) {
      applyApiError(error, form.setError, {
        EMAIL_TAKEN: "email",
        USERNAME_TAKEN: "username",
        MOBILE_TAKEN: "mobile",
        MOBILE_INVALID: "mobile",
        WHATSAPP_INVALID: "whatsapp",
      });
    }
  };

  if (verification) {
    return (
      <VerifyEmailStep
        email={verification.email}
        expiresInMin={verification.expiresInMin}
        onVerified={() => goToBusinessStep(verification.account)}
        onChangeEmail={() => setVerification(null)}
      />
    );
  }

  return (
    <AuthCard title={SIGNUP_STEPS[0]} subtitle={CREATE_ACCOUNT_SUBTITLE}>
      <FormProvider {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
          <FormTextField<Values> name="name" label={CREATE_ACCOUNT_FIELDS.name.label} required autoComplete="name" placeholder={CREATE_ACCOUNT_FIELDS.name.placeholder} />

          <FieldRow>
            <FormTextField<Values> name="username" label={CREATE_ACCOUNT_FIELDS.username.label} required autoComplete="username" placeholder={CREATE_ACCOUNT_FIELDS.username.placeholder} />
            <FormTextField<Values>
              name="email"
              label={CREATE_ACCOUNT_FIELDS.email.label}
              required
              type="email"
              autoComplete="email"
              placeholder={CREATE_ACCOUNT_FIELDS.email.placeholder}
            />
          </FieldRow>

          <FormSelectField<Values> name="country" label={CREATE_ACCOUNT_FIELDS.country.label} options={COUNTRIES} />

          <PhoneField />

          <FormCheckbox<Values> name="whatsappSameAsMobile">
            <span className="text-xs leading-4 font-medium text-slate-600">{CREATE_ACCOUNT_FIELDS.whatsappSameAsMobile.label}</span>
          </FormCheckbox>

          {!whatsappSame && (
            <FormTextField<Values>
              name="whatsapp"
              label={CREATE_ACCOUNT_FIELDS.whatsapp.label}
              required
              type="tel"
              inputMode="numeric"
              placeholder={CREATE_ACCOUNT_FIELDS.whatsapp.placeholder}
            />
          )}

          <div className="pt-1">
            <FormPasswordField<Values>
              name="password"
              label={CREATE_ACCOUNT_FIELDS.password.label}
              required
              hint={CREATE_ACCOUNT_FIELDS.password.hint}
              autoComplete="new-password"
              placeholder={CREATE_ACCOUNT_FIELDS.password.placeholder}
              strengthMinLength={PASSWORD_MIN_LENGTH}
            />
          </div>

          <TermsCheckbox />

          {serverError && <ErrorMessage>{serverError}</ErrorMessage>}

          <GradientButton type="submit" disabled={form.formState.isSubmitting}>
            {form.formState.isSubmitting ? SIGNUP_TEXT.creatingAccount : CREATE_ACCOUNT_SUBMIT_LABEL}
          </GradientButton>

          <SignInPrompt />
        </form>
      </FormProvider>
    </AuthCard>
  );
}
