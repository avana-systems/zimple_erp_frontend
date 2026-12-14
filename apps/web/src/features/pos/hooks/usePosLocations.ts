"use client";

import { useQuery } from "@tanstack/react-query";
import { posService } from "@/services/posService";
import { POS_QUERY_KEYS } from "../lib/posQueryKeys";

/** The business's locations, for choosing where a new counter sits. */
export function usePosLocations() {
  return useQuery({ queryKey: POS_QUERY_KEYS.locations, queryFn: posService.locations });
}
