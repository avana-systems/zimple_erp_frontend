"use client";

import { useQuery } from "@tanstack/react-query";
import { businessService } from "@/services/businessService";
import { SESSION_QUERY_KEYS } from "./sessionQueryKeys";

/** GET /business-masters/current: the business this session is in. */
export function useCurrentBusiness() {
  return useQuery({ queryKey: SESSION_QUERY_KEYS.currentBusiness, queryFn: businessService.current });
}
