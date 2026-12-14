"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { businessCleared } from "@zimple/shared";
import { ROUTES } from "@/lib/constants";
import { businessMissing } from "@/services/businessMissing";
import { useAppDispatch } from "@/store/useAppDispatch";

/**
 * When the backend says the account has no business (saved sign-up progress is out of date, e.g. after a
 * database reset), forgets the saved business and sends the person to Business Registration. Renders nothing.
 */
export function BusinessMissingRedirect() {
  const router = useRouter();
  const dispatch = useAppDispatch();

  useEffect(() => {
    businessMissing.setHandler(() => {
      dispatch(businessCleared());
      router.replace(ROUTES.setupBusiness);
    });
    return () => businessMissing.setHandler(null);
  }, [dispatch, router]);

  return null;
}
