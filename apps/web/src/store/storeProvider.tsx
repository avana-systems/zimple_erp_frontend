"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Provider } from "react-redux";
import { makeStore, signupRestored } from "@zimple/shared";
import { signupStorage } from "./signupStorage";

/** One Redux store per browser session (never shared between server requests). */
export function StoreProvider({ children }: { children: ReactNode }) {
  const [store] = useState(makeStore);

  // Restore after mount (not during render) so the server and first client render match.
  useEffect(() => {
    store.dispatch(signupRestored(signupStorage.load()));
    return store.subscribe(() => signupStorage.save(store.getState().signup));
  }, [store]);

  return <Provider store={store}>{children}</Provider>;
}
