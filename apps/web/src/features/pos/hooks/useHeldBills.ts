"use client";

import { useQuery } from "@tanstack/react-query";
import { salesService } from "@/services/salesService";
import { POS_QUERY_KEYS } from "../lib/posQueryKeys";
import { usePosCounter } from "./usePosCounter";

/** Bills held on this counter, oldest first. */
export function useHeldBills() {
  const counter = usePosCounter().data;
  return useQuery({
    queryKey: POS_QUERY_KEYS.heldBills(counter?.id ?? ""),
    queryFn: () => salesService.heldBills(counter!.location_master_id, counter!.id),
    enabled: !!counter,
  });
}
