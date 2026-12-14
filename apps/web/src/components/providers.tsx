"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState, type ReactNode } from "react";
import { BusinessMissingRedirect } from "@/features/session/components/businessMissingRedirect";
import { SessionExpiredRedirect } from "@/features/session/components/sessionExpiredRedirect";
import { StoreProvider } from "@/store/storeProvider";

export function Providers({ children }: { children: ReactNode }) {
  // One QueryClient per browser session.
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: { queries: { staleTime: 60_000, retry: 1, refetchOnWindowFocus: false } },
      }),
  );
  return (
    <StoreProvider>
      <QueryClientProvider client={queryClient}>
        <SessionExpiredRedirect />
        <BusinessMissingRedirect />
        {children}
      </QueryClientProvider>
    </StoreProvider>
  );
}
