"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  businessDraftSaved,
  businessSaved,
  selectBusinessDraft,
  selectCreatedAccount,
  selectSavedBusiness,
  setupBusinessSchema,
  type SetupBusinessInput,
  type SetupBusinessValues,
} from "@zimple/shared";
import { InfoNote } from "@/components/feedback/infoNote";
import { StatusMessage } from "@/components/feedback/statusMessage";
import { GradientButton } from "@/components/form/gradientButton";
import {
  ROUTES,
  SETUP_BUSINESS_DEFAULTS,
  SETUP_BUSINESS_SUBMIT_LABEL,
  SETUP_BUSINESS_SUBTITLE,
  SETUP_BUSINESS_TEXT,
  SIGNUP_STEPS,
} from "@/lib/constants";
import { useAppDispatch } from "@/store/useAppDispatch";
import { useAppSelector } from "@/store/useAppSelector";
import { AuthCard } from "./authCard";
import { SetupBusinessActions } from "./setupBusinessActions";
import { SetupBusinessFields } from "./setupBusinessFields";

export function SetupBusinessForm() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const account = useAppSelector(selectCreatedAccount);
  const savedBusiness = useAppSelector(selectSavedBusiness);
  const draft = useAppSelector(selectBusinessDraft);
  const [draftSaved, setDraftSaved] = useState(false);
  const form = useForm<SetupBusinessInput, unknown, SetupBusinessValues>({
    resolver: zodResolver(setupBusinessSchema),
    defaultValues: draft ?? SETUP_BUSINESS_DEFAULTS,
  });

  // Step 2 needs step 1: send people back if they open this page directly.
  useEffect(() => {
    if (!account) router.replace(ROUTES.createAccount);
  }, [account, router]);

  if (!account) return null;

  // No backend or dashboard yet: keep the details in Redux and confirm.
  const onSubmit = (data: SetupBusinessValues) => dispatch(businessSaved(data));

  const onSaveDraft = () => {
    dispatch(businessDraftSaved(form.getValues()));
    setDraftSaved(true);
  };

  return (
    <AuthCard title={SIGNUP_STEPS[1]} subtitle={SETUP_BUSINESS_SUBTITLE}>
      {savedBusiness ? (
        <StatusMessage>
          {SETUP_BUSINESS_TEXT.businessSavedFor} <strong>{savedBusiness.legalName}</strong>.{" "}
          {SETUP_BUSINESS_TEXT.dashboardComing}
        </StatusMessage>
      ) : (
        <FormProvider {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
            <SetupBusinessFields />
            <InfoNote label={SETUP_BUSINESS_TEXT.noteLabel} text={SETUP_BUSINESS_TEXT.note} />
            <GradientButton
              type="submit"
              disabled={form.formState.isSubmitting}
              className="flex items-center justify-center gap-1.5"
            >
              {SETUP_BUSINESS_SUBMIT_LABEL}
              <ArrowRight aria-hidden className="size-4" />
            </GradientButton>
            <SetupBusinessActions
              onBack={() => router.push(ROUTES.createAccount)}
              onSaveDraft={onSaveDraft}
              draftSaved={draftSaved}
            />
          </form>
        </FormProvider>
      )}
    </AuthCard>
  );
}
