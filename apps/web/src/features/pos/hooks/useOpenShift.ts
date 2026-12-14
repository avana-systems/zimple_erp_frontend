"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { posService } from "@/services/posService";
import { POS_QUERY_KEYS } from "../lib/posQueryKeys";
import { usePosCounter } from "./usePosCounter";

/** Opens a cashier shift on the POS counter with the counted opening float (in rupees, e.g. "2000.00"). */
export function useOpenShift() {
  const queryClient = useQueryClient();
  const counter = usePosCounter().data;

  return useMutation({
    mutationFn: (openingFloat: string) => posService.openShift({ counter_master_id: counter!.id, opening_float: openingFloat }),
    onSuccess: () => {
      if (counter) queryClient.invalidateQueries({ queryKey: POS_QUERY_KEYS.syncStatus(counter.id) });
    },
  });
}
