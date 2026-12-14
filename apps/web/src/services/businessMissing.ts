import { createSignal } from "./createSignal";

/** Fired when a request needs a business but the account has none; BusinessMissingRedirect listens. */
export const businessMissing = createSignal();
