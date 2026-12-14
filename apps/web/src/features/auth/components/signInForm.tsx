"use client";

import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signInSchema, type SignInInput, type SignInValues } from "@zimple/shared";
import { ErrorMessage } from "@/components/feedback/errorMessage";
import { FormPasswordField } from "@/components/form/formPasswordField";
import { FormTextField } from "@/components/form/formTextField";
import { GradientButton } from "@/components/form/gradientButton";
import { applyApiError } from "@/lib/api/applyApiError";
import { SIGN_IN_TEXT } from "@/lib/constants";
import { authService } from "@/services/authService";
import { useCompleteSignIn } from "../hooks/useCompleteSignIn";
import { AuthCard } from "./authCard";
import { CreateAccountPrompt } from "./createAccountPrompt";
import { SignInMfaStep } from "./signInMfaStep";

/** Sign In with email / mobile / username and password (then the authenticator code when two-factor is on). */
export function SignInForm() {
  const completeSignIn = useCompleteSignIn();
  const [mfaToken, setMfaToken] = useState<string | null>(null);
  const form = useForm<SignInInput, unknown, SignInValues>({ resolver: zodResolver(signInSchema), defaultValues: { identifier: "", password: "" } });
  const serverError = form.formState.errors.root?.server?.message;

  const onSubmit = async (values: SignInValues) => {
    try {
      const result = await authService.login(values);
      if (result.mfa_required) setMfaToken(result.mfa_token);
      else await completeSignIn(result);
    } catch (error) {
      applyApiError(error, form.setError);
    }
  };

  if (mfaToken) return <SignInMfaStep mfaToken={mfaToken} onSignedIn={completeSignIn} onBack={() => setMfaToken(null)} />;

  return (
    <AuthCard title={SIGN_IN_TEXT.title} subtitle={SIGN_IN_TEXT.subtitle}>
      <FormProvider {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
          <FormTextField<SignInInput>
            name="identifier"
            label={SIGN_IN_TEXT.identifierLabel}
            required
            autoComplete="username"
            autoFocus
            placeholder={SIGN_IN_TEXT.identifierPlaceholder}
          />
          <FormPasswordField<SignInInput>
            name="password"
            label={SIGN_IN_TEXT.passwordLabel}
            required
            autoComplete="current-password"
            placeholder={SIGN_IN_TEXT.passwordPlaceholder}
          />
          {serverError && <ErrorMessage>{serverError}</ErrorMessage>}
          <GradientButton type="submit" disabled={form.formState.isSubmitting}>
            {form.formState.isSubmitting ? SIGN_IN_TEXT.submitting : SIGN_IN_TEXT.submit}
          </GradientButton>
          <CreateAccountPrompt />
        </form>
      </FormProvider>
    </AuthCard>
  );
}
