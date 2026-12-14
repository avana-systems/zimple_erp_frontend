"use client";

import { useEffect, useRef } from "react";
import { PINCODE_REGEX } from "@zimple/shared";
import { pincodeService } from "@/services/pincodeService";
import { useCustomerEditor } from "./useCustomerEditor";

/** Once a new valid pincode is typed, fills the District, an empty City, and the State. */
export function useCustomerPincode() {
  const { state, dispatch } = useCustomerEditor();
  const { customer_pincode: pincode, customer_city: city } = state.form;
  const savedPincode = state.saved.customer_pincode;
  const cityRef = useRef(city);

  useEffect(() => {
    cityRef.current = city;
  }, [city]);

  useEffect(() => {
    if (!PINCODE_REGEX.test(pincode) || pincode === savedPincode) return;
    const controller = new AbortController();
    pincodeService.lookup(pincode, controller.signal).then((lookup) => {
      if (!lookup || controller.signal.aborted) return;
      dispatch({
        type: "patch",
        patch: {
          customer_district: lookup.city,
          ...(cityRef.current.trim() ? {} : { customer_city: lookup.city }),
          ...(lookup.stateCode ? { customer_state_code: lookup.stateCode } : {}),
        },
      });
    });
    return () => controller.abort();
  }, [pincode, savedPincode, dispatch]);
}
