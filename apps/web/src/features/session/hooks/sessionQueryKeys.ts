/** TanStack Query keys for the signed-in session. */
export const SESSION_QUERY_KEYS = {
  me: ["session", "me"] as const,
  currentBusiness: ["session", "currentBusiness"] as const,
  businessGstin: ["session", "businessGstin"] as const,
};
