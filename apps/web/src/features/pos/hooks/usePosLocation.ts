"use client";

import { useQuery } from "@tanstack/react-query";
import { posService } from "@/services/posService";
import { POS_QUERY_KEYS } from "../lib/posQueryKeys";
import { usePosCounter } from "./usePosCounter";

/** The location of the POS counter (its state code decides CGST/SGST or IGST). */
export function usePosLocation() {
  const locationId = usePosCounter().data?.location_master_id ?? "";
  return useQuery({
    queryKey: POS_QUERY_KEYS.location(locationId),
    queryFn: () => posService.location(locationId),
    enabled: !!locationId,
    staleTime: Infinity,
  });
}
