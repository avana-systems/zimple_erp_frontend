"use client";

import { useQuery } from "@tanstack/react-query";
import { authService } from "@/services/authService";
import { SESSION_QUERY_KEYS } from "./sessionQueryKeys";

/** GET /me: the signed-in user. */
export function useMe() {
  return useQuery({ queryKey: SESSION_QUERY_KEYS.me, queryFn: authService.me });
}
