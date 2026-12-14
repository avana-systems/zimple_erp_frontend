"use client";

import { useQuery } from "@tanstack/react-query";
import { posService } from "@/services/posService";
import { POS_QUERY_KEYS } from "../lib/posQueryKeys";
import { usePosCounter } from "./usePosCounter";

/** The counter's open shift and last bill. */
export function useSyncStatus() {
  const counter = usePosCounter().data;
  return useQuery({
    queryKey: POS_QUERY_KEYS.syncStatus(counter?.id ?? ""),
    queryFn: () => posService.syncStatus(counter!.id, counter!.location_master_id),
    enabled: !!counter,
  });
}
