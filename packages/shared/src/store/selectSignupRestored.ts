import type { RootState } from './rootReducer';

/** True once saved sign-up progress has been loaded, so a missing account really means step 1 wasn't done. */
export function selectSignupRestored(state: RootState) {
  return state.signup.restored;
}
