import { configureStore } from '@reduxjs/toolkit';
import { rootReducer } from './rootReducer';

/** Creates a Redux store. Each app calls this once, inside its provider. */
export function makeStore() {
  return configureStore({ reducer: rootReducer });
}

export type AppStore = ReturnType<typeof makeStore>;
export type AppDispatch = AppStore['dispatch'];
