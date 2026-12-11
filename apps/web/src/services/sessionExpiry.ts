/** Called when the session can't be renewed (refresh token missing, expired or revoked). */
let handler: (() => void) | null = null;

/** Lets the app react when axios gives up on the session; SessionExpiredRedirect registers the handler. */
export const sessionExpiry = {
  setHandler(next: (() => void) | null) {
    handler = next;
  },

  notify() {
    handler?.();
  },
};
