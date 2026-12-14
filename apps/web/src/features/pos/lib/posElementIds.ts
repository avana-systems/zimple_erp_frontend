/** DOM ids the keyboard shortcuts move focus to. */
export const POS_ELEMENT_IDS = {
  scan: "pos-scan",
  tender: "pos-tender",
  search: "pos-search",
  customerSearch: "pos-customer-search",
  billDiscount: "pos-bill-discount",
  manualRow: "pos-manual-row",
  fastPick: "pos-fast-pick",
  /** Quantity input of a cart line: `${qtyPrefix}${line.key}`. */
  qtyPrefix: "pos-qty-",
} as const;
