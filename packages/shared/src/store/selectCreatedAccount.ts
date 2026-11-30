import type { RootState } from './rootReducer';

/** Account created at step 1, or null before the form is submitted. */
export function selectCreatedAccount(state: RootState) {
  return state.signup.account;
}
