import { ROUTES } from "@/lib/constants";

/** Dashboard shortcut tiles; `href` is set once the module has a page. */
export const QUICK_ACTION_ITEMS = [
  { id: "pos", title: "Fast GST POS", subtitle: "F8 Shortcut", href: ROUTES.pos },
  { id: "audit", title: "Physical Audit", subtitle: "Scan Barcode", href: null },
  { id: "voucher", title: "Voucher Entry", subtitle: "Debit/Credit Note", href: null },
  { id: "eway", title: "Bulk E-Way Bill", subtitle: "NIC Batch Sync", href: null },
] as const;
