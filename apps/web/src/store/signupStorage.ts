import type { SavedSignup } from "@zimple/shared";

/** sessionStorage key for sign-up progress. It lasts until the tab is closed; the password is never in it. */
const SIGNUP_STORAGE_KEY = "zimple.signup";

/** Saves sign-up progress for this tab so a reload doesn't lose it. */
export const signupStorage = {
  load(): SavedSignup | null {
    try {
      const raw = sessionStorage.getItem(SIGNUP_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SavedSignup) : null;
    } catch {
      return null;
    }
  },

  save({ account, business, businessDraft, session }: SavedSignup) {
    try {
      sessionStorage.setItem(SIGNUP_STORAGE_KEY, JSON.stringify({ account, business, businessDraft, session } satisfies SavedSignup));
    } catch {
      // Storage blocked or full: progress just won't survive a reload.
    }
  },
};
