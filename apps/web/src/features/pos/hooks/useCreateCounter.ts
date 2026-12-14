"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { posService } from "@/services/posService";
import { POS_QUERY_KEYS } from "../lib/posQueryKeys";

/** Adds a POS counter, then reloads the counter list so the screen moves on to opening a shift. */
export function useCreateCounter() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: posService.createCounter,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: POS_QUERY_KEYS.counters }),
  });
}
