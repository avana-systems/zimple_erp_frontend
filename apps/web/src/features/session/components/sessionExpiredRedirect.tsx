"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { signupReset } from "@zimple/shared";
import { ROUTES } from "@/lib/constants";
import { sessionExpiry } from "@/services/sessionExpiry";
import { useAppDispatch } from "@/store/useAppDispatch";

/**
 * When the login session can't be renewed (refresh token expired or revoked), clears the saved
 * sign-up progress and cached data and sends the person back to Create Account. Renders nothing.
 */
export function SessionExpiredRedirect() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();

  useEffect(() => {
    sessionExpiry.setHandler(() => {
      dispatch(signupReset());
      queryClient.clear();
      router.replace(ROUTES.createAccount);
    });
    return () => sessionExpiry.setHandler(null);
  }, [dispatch, queryClient, router]);

  return null;
}
