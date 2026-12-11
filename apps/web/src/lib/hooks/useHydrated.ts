"use client";

import { useSyncExternalStore } from "react";
import { noopSubscribe } from "@/lib/utils/noopSubscribe";

/** False on the server and while hydrating (so both renders match), true afterwards. */
export function useHydrated(): boolean {
  return useSyncExternalStore(noopSubscribe, () => true, () => false);
}
