"use client";

import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { verifyEmailSchema, type VerifyEmailInput, type VerifyEmailValues } from "@zimple/shared";
import { ErrorMessage } from "@/components/feedback/errorMessage";
import { StatusMessage } from "@/components/feedback/statusMessage";
import { FormTextField } from "@/components/form/formTextField";
import { GradientButton } from "@/components/form/gradientButton";
import { applyApiError } from "@/lib/api/applyApiError";
import { SIGNUP_TEXT, VERIFY_EMAIL_DEFAULTS, VERIFY_EMAIL_SUBMIT_LABEL, VERIFY_EMAIL_TITLE } from "@/lib/constants";
import { authService } from "@/services/authService";
import { AuthCard } from "./authCard";

type VerifyEmailStepProps = {
  email: string;
  /** How long the emailed code stays valid, from the sign-up response. */
  expiresInMin: number;
  onVerified: () => void | Promise<void>;
  onChangeEmail: () => void;
};

/** Second half of Owner Registration: enter the 6-digit code emailed after sign-up. */
export function VerifyEmailStep({ email, expiresInMin, onVerified, onChangeEmail }: VerifyEmailStepProps) {
  const [resent, setResent] = useState(false);
  const [resending, setResending] = useState(false);
  const form = useForm<VerifyEmailInput, unknown, VerifyEmailValues>({
    resolver: zodResolver(verifyEmailSchema),
    defaultValues: VERIFY_EMAIL_DEFAULTS,
  });
  const serverError = form.formState.errors.root?.server?.message;

  const onSubmit = async ({ code }: VerifyEmailValues) => {
    try {
      await authService.verifyEmail({ email, code });
      await onVerified();
    } catch (error) {
      applyApiError(error, form.setError);
    }
  };

  const onResend = async () => {
    setResending(true);
    setResent(false);
    form.clearErrors();
    try {
      await authService.resendOtp({ email, purpose: "email_verification" });
      setResent(true);
    } catch (error) {
      applyApiError(error, form.setError);
    } finally {
      setResending(false);
    }
  };

  return (
    <AuthCard title={VERIFY_EMAIL_TITLE} subtitle={`${SIGNUP_TEXT.codeSentTo} ${email}`}>
      <FormProvider {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
          <FormTextField<VerifyEmailInput>
            name="code"
            label={SIGNUP_TEXT.codeLabel}
            required
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            placeholder="123456"
            autoFocus
            hint={`${SIGNUP_TEXT.codeExpiresIn} ${expiresInMin} ${SIGNUP_TEXT.minutes}`}
            className="text-center text-lg tracking-[0.5em]"
          />

          {serverError && <ErrorMessage>{serverError}</ErrorMessage>}
          {resent && <StatusMessage>{SIGNUP_TEXT.codeResent}</StatusMessage>}

          <GradientButton type="submit" disabled={form.formState.isSubmitting}>
            {form.formState.isSubmitting ? SIGNUP_TEXT.verifying : VERIFY_EMAIL_SUBMIT_LABEL}
          </GradientButton>

          <div className="flex items-center justify-between text-xs font-semibold">
            <button type="button" onClick={onChangeEmail} className="text-slate-500 hover:text-slate-700 hover:underline">
              {SIGNUP_TEXT.changeEmail}
            </button>
            <button type="button" onClick={onResend} disabled={resending} className="text-teal-600 hover:underline disabled:opacity-60">
              {SIGNUP_TEXT.resendCode}
            </button>
          </div>
        </form>
      </FormProvider>
    </AuthCard>
  );
}
