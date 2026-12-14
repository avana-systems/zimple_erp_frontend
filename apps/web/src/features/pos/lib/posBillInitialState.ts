import type { PosBillState } from "./posTypes";

/** An empty bill for a walk-in customer. */
export const POS_BILL_INITIAL_STATE: PosBillState = { lines: [], customer: null, heldRef: null, billDiscountPct: 0, lastAdded: null };
