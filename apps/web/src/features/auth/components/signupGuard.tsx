"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { selectCreatedAccount, selectSavedBusiness, selectSignupRestored } from "@zimple/shared";
import { useHydrated } from "@/lib/hooks/useHydrated";
import { tokenStorage } from "@/services/tokenStorage";
import { useAppSelector } from "@/store/useAppSelector";
import { getSignupRedirect, type GuardedPage } from "../lib/getSignupRedirect";

/** Set NEXT_PUBLIC_SKIP_SIGNUP_GUARD=true in .env.local to open guarded pages directly while developing. */
const SKIP_GUARD = process.env.NEXT_PUBLIC_SKIP_SIGNUP_GUARD === "true";

/**
 * Keeps sign-up in order: Owner Registration → Business Registration → Dashboard.
 * Renders nothing until saved progress has loaded, then either shows the page or sends the person
 * to the first step they have not finished.
 */
export function SignupGuard({ page, children }: { page: GuardedPage; children: ReactNode }) {
  const router = useRouter();
  const hydrated = useHydrated();
  const restored = useAppSelector(selectSignupRestored) && hydrated;
  // Owner step is done only with saved details AND a login session (refresh token from verifying the email).
  const hasAccount = !!useAppSelector(selectCreatedAccount) && hydrated && !!tokenStorage.getRefreshToken();
  const hasBusiness = !!useAppSelector(selectSavedBusiness);
  const target = SKIP_GUARD ? null : getSignupRedirect(page, { hasAccount, hasBusiness });

  useEffect(() => {
    if (restored && target) router.replace(target);
  }, [restored, target, router]);

  // Mount the page only after restoring, so saved drafts become starting values.
  if (!restored || target) return null;
  return children;
}
