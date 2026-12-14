import { POS_BILL_INITIAL_STATE } from "./posBillInitialState";
import type { PosBillAction, PosBillState } from "./posTypes";

/** Cart and customer for the bill being rung up. Adding an item already in the cart adds to its quantity. */
export function posBillReducer(state: PosBillState, action: PosBillAction): PosBillState {
  switch (action.type) {
    case "add": {
      const existing = state.lines.find((line) => line.key === action.line.key);
      const lines = existing
        ? state.lines.map((line) => (line.key === action.line.key ? { ...line, qty: line.qty + action.line.qty } : line))
        : [...state.lines, action.line];
      return { ...state, lines, lastAdded: { name: action.line.name, at: Date.now() } };
    }
    case "setQty":
      return { ...state, lines: state.lines.map((line) => (line.key === action.key ? { ...line, qty: action.qty } : line)) };
    case "remove":
      return { ...state, lines: state.lines.filter((line) => line.key !== action.key) };
    case "setCustomer":
      return { ...state, customer: action.customer };
    case "setBillDiscount":
      return { ...state, billDiscountPct: action.pct };
    case "load":
      return { ...POS_BILL_INITIAL_STATE, lines: action.lines, heldRef: action.heldRef, customer: action.customer };
    case "clear":
      return POS_BILL_INITIAL_STATE;
  }
}
