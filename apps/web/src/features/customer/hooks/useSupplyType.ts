"use client";

import { useQuery } from "@tanstack/react-query";
import { customerService } from "@/services/customerService";
import { CUSTOMER_QUERY_KEYS } from "../lib/customerQueryKeys";

/**
 * "Intra-State CGST+SGST" or "Inter-State IGST" for the origin location against the state.
 * `checkedGstin` must already have passed the GSTIN check (its state then decides); pass "" otherwise.
 */
export function useSupplyType(locationId: string, stateCode: string, checkedGstin: string) {
  return useQuery({
    queryKey: CUSTOMER_QUERY_KEYS.supplyType(locationId, stateCode, checkedGstin),
    queryFn: () => customerService.supplyType({ location_id: locationId, state_code: checkedGstin ? undefined : stateCode, customer_gstin: checkedGstin || undefined }),
    enabled: !!locationId && (!!checkedGstin || !!stateCode),
    retry: false,
  });
}
