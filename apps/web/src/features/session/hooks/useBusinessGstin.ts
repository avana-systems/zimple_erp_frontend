"use client";

import { useQuery } from "@tanstack/react-query";
import { legalEntityService } from "@/services/legalEntityService";
import { SESSION_QUERY_KEYS } from "./sessionQueryKeys";

/**
 * The business's GSTIN, or null when it registered without one.
 * GET /business-masters/current does not include it, so it is read from the first legal entity's first active GST registration.
 */
export function useBusinessGstin() {
  return useQuery({
    queryKey: SESSION_QUERY_KEYS.businessGstin,
    queryFn: async () => {
      const [entity] = await legalEntityService.list();
      if (!entity) return null;
      const registrations = await legalEntityService.listGstRegistrations(entity.id);
      return registrations.find((r) => r.is_active)?.gstin ?? null;
    },
  });
}
