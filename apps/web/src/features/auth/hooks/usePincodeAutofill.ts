"use client";

import { useEffect, useRef, useState } from "react";
import { useFormContext, useWatch } from "react-hook-form";
import { PINCODE_REGEX, type SetupBusinessInput } from "@zimple/shared";
import { pincodeService } from "@/services/pincodeService";

/**
 * Fills City / District (and State, unless a verified GSTIN already set it) once a valid
 * 6-digit pincode is typed. A city the user typed themselves is never overwritten.
 * Must run inside the Business Setup FormProvider.
 */
export function usePincodeAutofill(gstinVerified: boolean) {
  const { control, getValues, setValue } = useFormContext<SetupBusinessInput>();
  const pincode = useWatch({ control, name: "pincode" })?.trim() ?? "";
  const valid = PINCODE_REGEX.test(pincode);
  /** The last pincode looked up, and whether it filled the form. */
  const [result, setResult] = useState<{ pincode: string; filled: boolean } | null>(null);
  /** City we filled in last, so we can tell it apart from one the user typed. */
  const autofilledCity = useRef<string | null>(null);

  useEffect(() => {
    if (!valid) return;
    const controller = new AbortController();

    pincodeService.lookup(pincode, controller.signal).then((lookup) => {
      if (controller.signal.aborted) return;
      if (!lookup) return setResult({ pincode, filled: false });

      const currentCity = getValues("city").trim();
      if (!currentCity || currentCity === autofilledCity.current) {
        setValue("city", lookup.city, { shouldValidate: true, shouldDirty: true });
        autofilledCity.current = lookup.city;
      }
      if (!gstinVerified && lookup.stateCode) {
        setValue("state", lookup.stateCode, { shouldValidate: true, shouldDirty: true });
      }
      setResult({ pincode, filled: true });
    });

    return () => controller.abort();
  }, [pincode, valid, gstinVerified, getValues, setValue]);

  const current = valid && result?.pincode === pincode ? result : null;
  return {
    lookingUp: valid && !current,
    autoFilled: !!current?.filled,
  };
}
