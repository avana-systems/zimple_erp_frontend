import { ROUTES } from "@/lib/constants";

/** Pages that sit behind a sign-up step. */
export type GuardedPage = "setupBusiness" | "dashboard" | "pos" | "purchase" | "inventory" | "customers";

type SignupProgress = { hasAccount: boolean; hasBusiness: boolean };

/** Where to send someone instead of this page, or null to let them stay. */
export function getSignupRedirect(page: GuardedPage, { hasAccount, hasBusiness }: SignupProgress): string | null {
  if (!hasAccount) return ROUTES.createAccount;
  if (page === "setupBusiness") return hasBusiness ? ROUTES.dashboard : null;
  return hasBusiness ? null : ROUTES.setupBusiness;
}
