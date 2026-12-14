/** TanStack Query keys for the Item Master page. */
export const ITEM_QUERY_KEYS = {
  catalogAll: ["itemMaster", "catalog"] as const,
  catalog: (search: string, categoryId: string) => ["itemMaster", "catalog", search, categoryId] as const,
  catalogSummary: ["itemMaster", "catalogSummary"] as const,
  detail: (id: string) => ["itemMaster", "detail", id] as const,
  barcodeCheck: (code: string, itemId: string) => ["itemMaster", "barcodeCheck", code, itemId] as const,
  hsnVerify: (code: string) => ["itemMaster", "hsnVerify", code] as const,
  types: ["inventory", "types"] as const,
  groups: ["inventory", "groups"] as const,
  subGroups: ["inventory", "subGroups"] as const,
};
