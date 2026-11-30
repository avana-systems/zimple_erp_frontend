import { combineReducers } from '@reduxjs/toolkit';
import { signupSlice } from './signupSlice';

/** All Redux slices shared by the web and mobile apps. */
export const rootReducer = combineReducers({
  [signupSlice.name]: signupSlice.reducer,
});

export type RootState = ReturnType<typeof rootReducer>;
