"use client";
import { useEffect } from 'react';
import { useFormContext, useWatch } from 'react-hook-form';
import type { SetupBusinessInput } from '../schemas/setupBusinessSchema';
import { getGstinAutofill } from '../utils/getGstinAutofill';

/**
 * Business Setup form helper for both apps (must run inside a FormProvider).
 * Fills PAN and state from a valid GSTIN, and clears the GSTIN fields when
 * "I don't have GSTIN" is ticked. Returns what the form needs to show.
 */
export function useGstinAutofill() {
  const { control, setValue } = useFormContext<SetupBusinessInput>();
  const [gstin, noGstin] = useWatch({ control, name: ['gstin', 'noGstin'] });
  const autofill = noGstin ? null : getGstinAutofill(gstin);
  const pan = autofill?.pan;
  const stateCode = autofill?.stateCode;

  useEffect(() => {
    if (!pan || !stateCode) return;
    setValue('pan', pan, { shouldValidate: true });
    setValue('state', stateCode, { shouldValidate: true });
  }, [pan, stateCode, setValue]);

  useEffect(() => {
    if (!noGstin) return;
    setValue('gstin', '');
    setValue('eInvoicing', false);
  }, [noGstin, setValue]);

  return { noGstin, gstinVerified: !!autofill };
}
