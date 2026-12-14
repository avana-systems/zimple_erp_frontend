import type { CustomerListQuery } from "@/services/customerService";

/** TanStack Query keys for Customer Management. */
export const CUSTOMER_QUERY_KEYS = {
  listAll: ["customers", "list"] as const,
  list: (query: CustomerListQuery) => ["customers", "list", query] as const,
  summary: ["customers", "summary"] as const,
  options: ["customers", "options"] as const,
  nextCode: ["customers", "nextCode"] as const,
  detail: (id: string) => ["customers", "detail", id] as const,
  loyalty: (id: string) => ["customers", "loyalty", id] as const,
  audit: (id: string) => ["customers", "audit", id] as const,
  statement: (id: string) => ["customers", "statement", id] as const,
  gstinCheck: (gstin: string) => ["customers", "gstinCheck", gstin] as const,
  supplyType: (locationId: string, stateCode: string, gstin: string) => ["customers", "supplyType", locationId, stateCode, gstin] as const,
};
