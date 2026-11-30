"use client";

import { FormProvider, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  PASSWORD_MIN_LENGTH,
  accountCreated,
  createAccountSchema,
  selectCreatedAccount,
  toCreatedAccount,
  type CreateAccountValues,
  type CreateAccountInput,
} from "@zimple/shared";
import { FormCheckbox } from "@/components/form/formCheckbox";
import { FormPasswordField } from "@/components/form/formPasswordField";
import { FormSelectField } from "@/components/form/formSelectField";
import { FormTextField } from "@/components/form/formTextField";
import { GradientButton } from "@/components/form/gradientButton";
import {
  COUNTRIES,
  CREATE_ACCOUNT_DEFAULTS,
  CREATE_ACCOUNT_FIELDS,
  CREATE_ACCOUNT_SUBMIT_LABEL,
  CREATE_ACCOUNT_SUBTITLE,
  SIGNUP_STEPS,
} from "@/lib/constants";
import { useAppDispatch } from "@/store/useAppDispatch";
import { useAppSelector } from "@/store/useAppSelector";
import { AuthCard } from "./authCard";
import { PhoneField } from "./phoneField";
import { AccountCreatedMessage } from "./accountCreatedMessage";
import { SignInPrompt } from "./signInPrompt";
import { TermsCheckbox } from "./termsCheckbox";

type Values = CreateAccountInput;

export function CreateAccountForm() {
  const dispatch = useAppDispatch();
  const createdAccount = useAppSelector(selectCreatedAccount);
  const form = useForm<Values, unknown, CreateAccountValues>({
    resolver: zodResolver(createAccountSchema),
    defaultValues: CREATE_ACCOUNT_DEFAULTS,
  });
  const whatsappSame = useWatch({ control: form.control, name: "whatsappSameAsMobile" });

  // No backend yet: save the details (without the password) in Redux for step 2.
  const onSubmit = (data: CreateAccountValues) => dispatch(accountCreated(toCreatedAccount(data)));

  return (
    <AuthCard title={SIGNUP_STEPS[0]} subtitle={CREATE_ACCOUNT_SUBTITLE}>
      {createdAccount ? (
        <AccountCreatedMessage name={createdAccount.name} />
      ) : (
        <FormProvider {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
            <FormTextField<Values> name="name" label={CREATE_ACCOUNT_FIELDS.name.label} required autoComplete="name" placeholder={CREATE_ACCOUNT_FIELDS.name.placeholder} />

            <div className="flex flex-col gap-5 sm:flex-row sm:gap-4">
              <FormTextField<Values> name="username" label={CREATE_ACCOUNT_FIELDS.username.label} required autoComplete="username" placeholder={CREATE_ACCOUNT_FIELDS.username.placeholder} />
              <FormTextField<Values>
                name="email"
                label={CREATE_ACCOUNT_FIELDS.email.label}
                required
                type="email"
                autoComplete="email"
                placeholder={CREATE_ACCOUNT_FIELDS.email.placeholder}
              />
            </div>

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

            <GradientButton type="submit" disabled={form.formState.isSubmitting}>
              {CREATE_ACCOUNT_SUBMIT_LABEL}
            </GradientButton>

            <SignInPrompt />
          </form>
        </FormProvider>
      )}
    </AuthCard>
  );
}
