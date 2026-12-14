"use client";

import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { signedIn } from "@zimple/shared";
import { ROUTES } from "@/lib/constants";
import type { LoginSuccess } from "@/services/authService";
import { businessService } from "@/services/businessService";
import { useAppDispatch } from "@/store/useAppDispatch";

/**
 * After a successful login: opens a business (the backend binds the session itself when there is exactly one;
 * with several, the first is opened), remembers the session and goes to the Dashboard, or to Business
 * Registration when the account has no business yet.
 */
export function useCompleteSignIn() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();

  return async ({ owner, businesses, active_business_id }: LoginSuccess) => {
    const businessId = active_business_id ?? businesses[0]?.id ?? null;
    if (businessId && !active_business_id) await businessService.switch(businessId);
    queryClient.clear();
    dispatch(signedIn({ ownerId: owner.id, email: owner.email, businessId }));
    router.replace(businessId ? ROUTES.dashboard : ROUTES.setupBusiness);
  };
}
