/**
 * Every API address the web app calls, in one place.
 * Paths are relative to API_BASE_URL; services pass them to axiosInstance.
 */

/** The NestJS backend, including its global prefix (e.g. http://32.237.102.225:3000/api/v1). */
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://32.237.102.225:3000/api/v1";

/** Give up on a request after this long, so a stuck server doesn't hang the screen. */
export const API_TIMEOUT_MS = 20_000;

/** Backend error code: the access token is not bound to a business yet. */
export const BUSINESS_REQUIRED_CODE = "BUSINESS_REQUIRED";

export const API_ENDPOINTS = {
  auth: {
    signup: "/auth/signup",
    verifyEmail: "/auth/verify-email",
    resendOtp: "/auth/resend-otp",
    login: "/auth/login",
    loginMfa: "/auth/login/2fa",
    forgotPassword: "/auth/forgot-password",
    resetPassword: "/auth/reset-password",
    refresh: "/auth/refresh",
    logout: "/auth/logout",
    logoutAll: "/auth/logout-all",
  },
  profile: {
    me: "/me",
    changePassword: "/me/change-password",
    sessions: "/me/sessions",
    session: (id: string) => `/me/sessions/${id}`,
  },
  business: {
    register: "/business-masters",
    mine: "/business-masters/mine",
    switch: "/business-masters/switch",
    current: "/business-masters/current",
    setupStatus: "/business-masters/current/setup-status",
    completeSetup: "/business-masters/current/complete-setup",
    subscription: "/business-subscription",
  },
  legalEntity: {
    list: "/legal-entity-masters",
    byId: (id: string) => `/legal-entity-masters/${id}`,
    gstRegistrations: (legalEntityId: string) => `/legal-entity-masters/${legalEntityId}/gst-registrations`,
    gstRegistration: (id: string) => `/gst-registrations/${id}`,
  },
  location: {
    list: "/location-masters",
    byId: (id: string) => `/location-masters/${id}`,
    types: "/location-types",
  },
  pos: {
    productSearch: "/pos/product-search",
    syncStatus: "/pos/sync-status",
    counters: "/counter-masters",
    shifts: "/cashier-shifts",
    settings: "/sales-settings",
    modesOfPayment: "/mode-of-payments",
  },
  sales: {
    bills: "/sales-registers",
    print: (id: string) => `/sales-registers/${id}/print`,
    heldBills: "/sales-bill-pendings",
    heldBill: (ref: string) => `/sales-bill-pendings/${ref}`,
  },
  customer: {
    list: "/customer-masters",
    byId: (id: string) => `/customer-masters/${id}`,
    quick: "/customer-masters/quick",
    summary: "/customer-masters/summary",
    options: "/customer-masters/options",
    gstinCheck: (gstin: string) => `/customer-masters/gstin/${encodeURIComponent(gstin)}`,
    gstinVerify: (id: string) => `/customer-masters/${id}/gstin/verify`,
    nextCode: "/customer-masters/next-code",
    supplyType: "/customer-masters/supply-type",
    audit: (id: string) => `/customer-masters/${id}/audit`,
    statement: (id: string) => `/customer-masters/${id}/statement`,
    statementWhatsapp: (id: string) => `/customer-masters/${id}/statement/whatsapp`,
    loyalty: (id: string) => `/customer-masters/${id}/loyalty`,
    drafts: "/customer-drafts",
  },
  purchase: {
    context: "/purchase-entry/context",
    frequentSuppliers: "/purchase-entry/suppliers/frequent",
    supplierPanel: (id: string) => `/purchase-entry/suppliers/${id}/panel`,
    items: "/purchase-entry/items",
    scan: (code: string) => `/purchase-entry/items/scan/${encodeURIComponent(code)}`,
    categories: "/purchase-entry/categories",
    importSources: (supplierId: string) => `/purchase-entry/suppliers/${supplierId}/import-sources`,
    importLines: "/purchase-entry/import-lines",
    invoices: "/purchase-invoices",
    preview: "/purchase-invoices/preview",
    heldBills: "/purchase-bill-pendings",
    heldBill: (ref: string) => `/purchase-bill-pendings/${ref}`,
  },
  supplier: {
    list: "/accounts-masters/suppliers",
  },
  inventory: {
    item: (id: string) => `/item-masters/${id}`,
    items: "/item-masters",
    catalog: "/item-masters/catalog",
    catalogSummary: "/item-masters/catalog/summary",
    skuSuggestion: "/item-masters/sku-suggestion",
    barcodeCheck: (code: string) => `/item-masters/barcode-check/${encodeURIComponent(code)}`,
    duplicate: (id: string) => `/item-masters/${id}/duplicate`,
    barcodes: (id: string) => `/item-masters/${id}/barcodes`,
    generateBarcode: (id: string) => `/item-masters/${id}/barcodes/generate`,
    images: (id: string) => `/item-masters/${id}/images`,
    image: (id: string, imageId: string) => `/item-masters/${id}/images/${imageId}`,
    drafts: "/item-drafts",
    types: "/item-types",
    groups: "/item-groups",
    subGroups: "/item-sub-groups",
    hsnVerify: (code: string) => `/item-hsns/verify/${encodeURIComponent(code)}`,
    categories: "/item-categories",
    taxes: "/item-tax-masters",
    hsns: "/item-hsns",
    units: "/item-units",
  },
  dashboard: {
    overview: "/dashboard/overview",
    locations: "/dashboard/locations",
    dailyTarget: (locationId: string) => `/dashboard/locations/${locationId}/daily-target`,
    stockAlerts: "/dashboard/stock-alerts",
    expiringBatches: "/dashboard/expiring-batches",
    salesFeed: "/dashboard/sales-feed",
  },
} as const;

/** Requests that must never trigger a token refresh (they are how you get tokens in the first place). */
export const AUTH_FREE_ENDPOINTS: readonly string[] = [
  API_ENDPOINTS.auth.signup,
  API_ENDPOINTS.auth.verifyEmail,
  API_ENDPOINTS.auth.resendOtp,
  API_ENDPOINTS.auth.login,
  API_ENDPOINTS.auth.loginMfa,
  API_ENDPOINTS.auth.forgotPassword,
  API_ENDPOINTS.auth.resetPassword,
  API_ENDPOINTS.auth.refresh,
];

/** Route handlers inside this Next.js app (same origin, not the backend). */
export const NEXT_API_ENDPOINTS = {
  pincode: (pincode: string) => `/api/pincode/${pincode}`,
} as const;
