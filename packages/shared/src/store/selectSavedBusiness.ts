import type { RootState } from './rootReducer';

/** Business details saved at step 2, or null before the form is submitted. */
export function selectSavedBusiness(state: RootState) {
  return state.signup.business;
}
