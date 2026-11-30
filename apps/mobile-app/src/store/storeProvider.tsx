import { useState, type ReactNode } from 'react';
import { Provider } from 'react-redux';
import { makeStore } from '@zimple/shared';

/** Creates the app's Redux store once and makes it available to every screen. */
export function StoreProvider({ children }: { children: ReactNode }) {
  const [store] = useState(makeStore);
  return <Provider store={store}>{children}</Provider>;
}
