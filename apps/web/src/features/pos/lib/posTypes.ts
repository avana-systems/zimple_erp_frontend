/** One line in the POS cart. Money is in whole paise. */
export type CartLine = {
  /** Item id, plus the lot id when a specific lot was scanned. */
  key: string;
  itemId: string;
  name: string;
  description: string | null;
  /** Barcode, else product code. */
  code: string | null;
  hsn: string | null;
  /** Set only when a lot barcode was scanned; otherwise the backend picks the earliest-expiry lot. */
  lotId: string | null;
  lotCode: string | null;
  expiry: string | null;
  qty: number;
  unit: string;
  unitDecimals: number;
  mrpPaise: number | null;
  ratePaise: number;
  gstRate: number;
  cessRate: number;
};

/** The customer on the bill: a saved customer, or a walk-in with an optional name and phone. */
export type BillCustomer = {
  id: string | null;
  name: string;
  /** 10-digit mobile number, without +91. */
  phone: string;
  address: string | null;
  gstin: string | null;
  stateCode: string | null;
  allowCredit: boolean;
};

export type PosBillState = {
  lines: CartLine[];
  customer: BillCustomer | null;
  /** Held bill this cart was recalled from; billing it closes the held bill. */
  heldRef: string | null;
  /** Bill-level discount (F8 Disc %), as a percentage of the bill. */
  billDiscountPct: number;
  /** Line added last, for the "Added: …" notice. */
  lastAdded: { name: string; at: number } | null;
};

export type PosBillAction =
  | { type: "add"; line: CartLine }
  | { type: "setQty"; key: string; qty: number }
  | { type: "remove"; key: string }
  | { type: "setCustomer"; customer: BillCustomer | null }
  | { type: "setBillDiscount"; pct: number }
  | { type: "load"; lines: CartLine[]; heldRef: string; customer: BillCustomer | null }
  | { type: "clear" };
