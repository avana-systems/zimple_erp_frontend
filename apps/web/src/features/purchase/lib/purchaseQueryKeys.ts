/** TanStack Query keys for the Purchase Invoice screen. */
export const PURCHASE_QUERY_KEYS = {
  context: (locationId: string) => ["purchase", "context", locationId] as const,
  suppliers: (search: string) => ["purchase", "suppliers", search] as const,
  frequentSuppliers: (locationId: string) => ["purchase", "frequentSuppliers", locationId] as const,
  supplierPanel: (supplierId: string) => ["purchase", "supplierPanel", supplierId] as const,
  items: (locationId: string, supplierId: string, search: string, categoryId: string) => ["purchase", "items", locationId, supplierId, search, categoryId] as const,
  categories: (supplierId: string) => ["purchase", "categories", supplierId] as const,
  importSources: (supplierId: string) => ["purchase", "importSources", supplierId] as const,
  heldBills: (locationId: string) => ["purchase", "heldBills", locationId] as const,
  preview: (body: string) => ["purchase", "preview", body] as const,
};
