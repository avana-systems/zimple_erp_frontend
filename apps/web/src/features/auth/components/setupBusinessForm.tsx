"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  businessDraftSaved,
  businessSaved,
  selectBusinessDraft,
  setupBusinessSchema,
  type SetupBusinessInput,
  type SetupBusinessValues,
} from "@zimple/shared";
import { ErrorMessage } from "@/components/feedback/errorMessage";
import { InfoNote } from "@/components/feedback/infoNote";
import { FieldVariantProvider } from "@/components/form/fieldVariantProvider";
import { GradientButton } from "@/components/form/gradientButton";
import {
  ROUTES,
  SETUP_BUSINESS_DEFAULTS,
  SETUP_BUSINESS_SUBMIT_LABEL,
  SETUP_BUSINESS_SUBTITLE,
  SETUP_BUSINESS_TEXT,
  SETUP_BUSINESS_TITLE,
} from "@/lib/constants";
import { applyApiError } from "@/lib/api/applyApiError";
import { registerBusiness } from "../lib/registerBusiness";
import { useAppDispatch } from "@/store/useAppDispatch";
import { useAppSelector } from "@/store/useAppSelector";
import { AuthCard } from "./authCard";
import { SetupBusinessActions } from "./setupBusinessActions";
import { SetupBusinessFields } from "./setupBusinessFields";

/** Step 2 of sign-up. SignupGuard on the page makes sure step 1 is done first. */
export function SetupBusinessForm() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const draft = useAppSelector(selectBusinessDraft);
  const [draftSaved, setDraftSaved] = useState(false);
  const form = useForm<SetupBusinessInput, unknown, SetupBusinessValues>({
    resolver: zodResolver(setupBusinessSchema),
    defaultValues: draft ?? SETUP_BUSINESS_DEFAULTS,
  });

  const serverError = form.formState.errors.root?.server?.message;

  // Save to the backend, then mark the step done; SignupGuard then sees a saved business and opens the dashboard.
  const onSubmit = async (data: SetupBusinessValues) => {
    try {
      await registerBusiness(data);
      dispatch(businessSaved(data));
    } catch (error) {
      applyApiError(error, form.setError, {
        GSTIN_INVALID: "gstin",
        GSTIN_PAN_MISMATCH: "pan",
        GSTIN_STATE_MISMATCH: "state",
        STATE_UNKNOWN: "state",
      });
    }
  };

  const onSaveDraft = () => {
    dispatch(businessDraftSaved(form.getValues()));
    setDraftSaved(true);
  };

  return (
    <AuthCard title={SETUP_BUSINESS_TITLE} subtitle={SETUP_BUSINESS_SUBTITLE}>
      <FormProvider {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
          <FieldVariantProvider value="caps">
            <SetupBusinessFields />
          </FieldVariantProvider>
          <InfoNote label={SETUP_BUSINESS_TEXT.noteLabel} text={SETUP_BUSINESS_TEXT.note} />
          {serverError && <ErrorMessage>{serverError}</ErrorMessage>}
          <GradientButton
            type="submit"
            disabled={form.formState.isSubmitting}
            className="mt-4 flex items-center justify-center gap-1.5 rounded-xl from-teal-500 via-teal-500 to-cyan-500 text-xs leading-4 tracking-[0.6px] shadow-md"
          >
            {form.formState.isSubmitting ? SETUP_BUSINESS_TEXT.registering : SETUP_BUSINESS_SUBMIT_LABEL}
            <ArrowRight aria-hidden className="size-4" />
          </GradientButton>
          <SetupBusinessActions
            onBack={() => router.push(ROUTES.createAccount)}
            onSaveDraft={onSaveDraft}
            draftSaved={draftSaved}
          />
        </form>
      </FormProvider>
    </AuthCard>
  );
}
