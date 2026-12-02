import type { RootState } from './rootReducer';

/** Unfinished step 2 values saved with "Save as Draft", or null. */
export function selectBusinessDraft(state: RootState) {
  return state.signup.businessDraft;
}
