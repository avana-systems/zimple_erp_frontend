/** TanStack Query keys for the POS screen. */
export const POS_QUERY_KEYS = {
  settings: ["pos", "settings"] as const,
  modesOfPayment: ["pos", "modesOfPayment"] as const,
  counters: ["pos", "counters"] as const,
  locations: ["pos", "locations"] as const,
  location: (id: string) => ["pos", "location", id] as const,
  syncStatus: (counterId: string) => ["pos", "syncStatus", counterId] as const,
  heldBills: (counterId: string) => ["pos", "heldBills", counterId] as const,
  productSearch: (locationId: string, q: string) => ["pos", "productSearch", locationId, q] as const,
  customerSearch: (phone: string) => ["pos", "customerSearch", phone] as const,
  item: (id: string) => ["inventory", "item", id] as const,
  categories: ["inventory", "categories"] as const,
  categoryItems: (id: string) => ["inventory", "categoryItems", id] as const,
  taxes: ["inventory", "taxes"] as const,
  hsns: ["inventory", "hsns"] as const,
  units: ["inventory", "units"] as const,
};
