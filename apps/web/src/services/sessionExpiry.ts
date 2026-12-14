import { createSignal } from "./createSignal";

/** Fired when the session can't be renewed (refresh token missing, expired or revoked); SessionExpiredRedirect listens. */
export const sessionExpiry = createSignal();
