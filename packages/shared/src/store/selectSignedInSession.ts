import type { RootState } from './rootReducer';

/** The session started on the Sign In page, or null when the person came through sign-up (or is signed out). */
export function selectSignedInSession(state: RootState) {
  return state.signup.session;
}
