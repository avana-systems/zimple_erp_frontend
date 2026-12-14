"use client";

import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { verifyEmailSchema, type VerifyEmailInput, type VerifyEmailValues } from "@zimple/shared";
import { ErrorMessage } from "@/components/feedback/errorMessage";
import { FormTextField } from "@/components/form/formTextField";
import { GradientButton } from "@/components/form/gradientButton";
import { applyApiError } from "@/lib/api/applyApiError";
import { SIGN_IN_TEXT, SIGNUP_TEXT, VERIFY_EMAIL_DEFAULTS } from "@/lib/constants";
import { authService, type LoginSuccess } from "@/services/authService";
import { AuthCard } from "./authCard";

type SignInMfaStepProps = { mfaToken: string; onSignedIn: (result: LoginSuccess) => Promise<void>; onBack: () => void };

/** Second step of Sign In when two-factor is on: the 6-digit authenticator code. */
export function SignInMfaStep({ mfaToken, onSignedIn, onBack }: SignInMfaStepProps) {
  const form = useForm<VerifyEmailInput, unknown, VerifyEmailValues>({ resolver: zodResolver(verifyEmailSchema), defaultValues: VERIFY_EMAIL_DEFAULTS });
  const serverError = form.formState.errors.root?.server?.message;

  const onSubmit = async ({ code }: VerifyEmailValues) => {
    try {
      await onSignedIn(await authService.loginMfa({ mfa_token: mfaToken, code }));
    } catch (error) {
      applyApiError(error, form.setError);
    }
  };

  return (
    <AuthCard title={SIGN_IN_TEXT.mfaTitle} subtitle={SIGN_IN_TEXT.mfaSubtitle}>
      <FormProvider {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
          <FormTextField<VerifyEmailInput>
            name="code"
            label={SIGN_IN_TEXT.mfaLabel}
            required
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            placeholder="123456"
            autoFocus
            className="text-center text-lg tracking-[0.5em]"
          />
          {serverError && <ErrorMessage>{serverError}</ErrorMessage>}
          <GradientButton type="submit" disabled={form.formState.isSubmitting}>
            {form.formState.isSubmitting ? SIGNUP_TEXT.verifying : SIGN_IN_TEXT.mfaSubmit}
          </GradientButton>
          <button type="button" onClick={onBack} className="text-xs font-semibold text-slate-500 hover:text-slate-700 hover:underline">
            {SIGN_IN_TEXT.mfaBack}
          </button>
        </form>
      </FormProvider>
    </AuthCard>
  );
}
