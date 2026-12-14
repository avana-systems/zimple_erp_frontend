"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { dashboardService } from "@/services/dashboardService";
import { DASHBOARD_QUERY_KEYS } from "../lib/dashboardQueryKeys";

/** PUT /dashboard/locations/:id/daily-target, then reloads the branch ledger. */
export function useSetDailyTarget() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ locationId, target }: { locationId: string; target: string | null }) => dashboardService.setDailyTarget(locationId, target),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: DASHBOARD_QUERY_KEYS.locationsAll }),
  });
}
