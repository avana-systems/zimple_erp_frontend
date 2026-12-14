import { newPurchaseBill } from "./newPurchaseBill";
import type { PurchaseBillAction, PurchaseBillState } from "./purchaseTypes";

/** Bill edits. Scanning the same item and lot again adds one to its quantity instead of a new row. */
export function purchaseBillReducer(state: PurchaseBillState, action: PurchaseBillAction): PurchaseBillState {
  switch (action.type) {
    case "setSupplier":
      return { ...state, supplierId: action.supplierId, link: action.supplierId === state.supplierId ? state.link : null };
    case "setHeader":
      return { ...state, ...action.patch };
    case "addLine": {
      const { line } = action;
      const lastAdded = { name: line.item_name, at: Date.now() };
      const same = state.lines.find(
        (l) => l.item_master_id === line.item_master_id && l.item_child_barcode_id === line.item_child_barcode_id && l.batch_no === line.batch_no,
      );
      if (!same) return { ...state, lines: [...state.lines, line], lastAdded };
      const qty = String((Number.parseFloat(same.item_child_qty) || 0) + 1);
      return { ...state, lines: state.lines.map((l) => (l === same ? { ...l, item_child_qty: qty } : l)), lastAdded };
    }
    case "updateLine":
      return { ...state, lines: state.lines.map((l) => (l.key === action.key ? { ...l, [action.field]: action.value } : l)) };
    case "removeLine":
      return { ...state, lines: state.lines.filter((l) => l.key !== action.key) };
    case "import":
      return { ...state, link: action.link, lines: action.lines };
    case "load":
      return action.bill;
    case "clear":
      return newPurchaseBill();
  }
}
