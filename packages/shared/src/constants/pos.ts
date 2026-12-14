/** Sales Invoice (POS) screen. */

/** Payment methods shown at the till, matched to the backend's mode_of_payment.mop_type. */
export const POS_PAYMENT_METHODS = [
  { type: 'cash', label: 'Cash' },
  { type: 'upi', label: 'UPI / QR' },
  { type: 'card', label: 'Card' },
  { type: 'credit', label: 'Khata' },
] as const;
export type PosPaymentType = (typeof POS_PAYMENT_METHODS)[number]['type'];

/** Keyboard shortcuts; `key` is KeyboardEvent.key. */
export const POS_SHORTCUTS = [
  { key: 'F1', label: 'Help', action: 'help' },
  { key: 'F2', label: 'Scan Focus', action: 'scan' },
  { key: 'F4', label: 'Change Qty', action: 'qty' },
  { key: 'F6', label: 'Hold Bill', action: 'hold' },
  { key: 'F8', label: 'Disc %', action: 'discount' },
  { key: 'F9', label: 'Tender', action: 'tender' },
  { key: 'F10', label: 'Quick Pay', action: 'save' },
] as const;
/** Keys with no chip in the shortcut bar; `alt` means Alt (Option on Mac) must be held. */
export const POS_EXTRA_SHORTCUTS = [
  { key: 'F3', alt: false, label: 'Customer Search', action: 'customer' },
  { key: 'Insert', alt: false, label: 'Add Manual Row', action: 'manualRow' },
  { key: 's', alt: true, label: 'Product Search', action: 'search' },
  { key: 'p', alt: true, label: 'Fast Pick Produce', action: 'fastPick' },
  { key: 'Escape', alt: false, label: 'Void Bill', action: 'void' },
] as const;
export type PosShortcutAction = (typeof POS_SHORTCUTS)[number]['action'] | (typeof POS_EXTRA_SHORTCUTS)[number]['action'];

/** GST slabs always listed under the cart, even at ₹0.00; other rates appear once billed. */
export const POS_DEFAULT_TAX_SLABS = [0, 5, 18] as const;

/** Product name search starts after this many characters, after typing pauses for SEARCH_DEBOUNCE_MS. */
export const POS_SEARCH_MIN_CHARS = 2;
export const POS_SEARCH_DEBOUNCE_MS = 250;
/** How long the "Added: …" notice stays. */
export const POS_NOTICE_MS = 4000;
/** Counter added automatically the first time a business opens the POS. */
export const POS_DEFAULT_COUNTER_NAME = 'POS Counter #01';
/** Opening cash float of the shift the POS opens automatically. */
export const POS_OPENING_FLOAT = '0.00';
/** Indian mobile numbers are 10 digits; customer lookup runs once that many are typed. */
export const POS_PHONE_DIGITS = 10;

export const POS_TEXT = {
  pageTitle: 'Sales Invoice (POS)',
  counterFallback: 'POS Counter',
  activeSession: 'Active Session',
  noShift: 'No open shift',
  cashier: 'Cashier',
  billNo: 'BILL NO',
  newBillNo: 'NEW',
  noLocation: 'This business has no location yet. Add one before billing.',
  customer: 'Customer',
  walkInGuest: 'Walk-in Guest',
  customerSearchPlaceholder: 'Search Customer by Mobile / Name',
  noCustomerTitle: 'No Customer Selected',
  noCustomerHint: 'Walk-in Customer (Default) or search customer to credit loyalty points.',
  addNewCustomer: 'Add New Customer',
  customerType: 'Customer Type',
  walkInCustomer: 'Walk-in Customer',
  customerTypes: { retail: 'Retail Customer', wholesale: 'Wholesale Customer', b2b: 'B2B Customer' },
  removeCustomer: 'Remove customer from bill',
  noCustomers: 'No matching customers.',
  cancel: 'Cancel',
  mobileLabel: 'Mobile Number / PhonePe',
  mobilePlaceholder: '98765 43210',
  customerName: 'Customer Name',
  customerNamePlaceholder: 'e.g. Vikram Malhotra',
  address: 'Delivery / Billing Address',
  addressPlaceholder: '—',
  addCustomer: 'Add customer',
  b2bGstin: 'B2B GSTIN',
  scanSearch: 'Scan/Search',
  scannerReady: 'Scanner Ready',
  scanPlaceholder: 'Scan Barcode or SKU (F2)…',
  searchPlaceholder: 'Search Brand, Item Name, HSN...',
  noResults: 'No matching items in stock at this location.',
  searching: 'Searching…',
  inStock: 'in stock',
  added: 'Added',
  waiting: 'Waiting',
  awaitingScan: 'Awaiting scan or search...',
  readyForBarcode: 'Ready for barcode input',
  saved: 'Saved',
  notFound: 'No item found for',
  activeCart: 'Active Cart Items',
  lineItems: (n: number, units: number) => `${n} Line Items (${units} Units)`,
  holdBill: 'Hold Bill',
  recallHeld: (n: number) => `Recall Held Bill (${n})`,
  noHeld: 'No held bills on this counter.',
  clearCart: 'Clear Cart',
  cartEmptyTitle: 'Cart is Empty',
  cartEmptyHint: 'Scan item barcodes with a scanner [F2], search products [Alt+S], or select from Fast Pick items below.',
  scanBarcode: 'Scan Barcode',
  addManualRow: 'Add Manual Row',
  fastPickProduce: 'Fast Pick Produce',
  manualRowPlaceholder: 'Type barcode or SKU, press Enter',
  cartHintPress: 'Press',
  cartHintAddRow: 'to add row,',
  cartHintCycle: 'to cycle fields,',
  cartHintQty: 'for rapid Qty edit.',
  totalBilledUnits: 'Total Billed Units',
  pcs: 'Pcs',
  columns: ['#', 'Barcode / SKU', 'Item Description & Variant', 'HSN', 'Batch & Exp', 'Qty / Unit', 'MRP (₹)', 'Rate (₹)', 'GST', 'Taxable', 'Total (₹)'],
  decreaseQty: 'Decrease quantity',
  increaseQty: 'Increase quantity',
  removeLine: 'Remove item',
  quantity: 'Quantity',
  expiry: 'Exp',
  taxSlabs: 'GST TAX SLABS',
  printer: 'Connected Thermal Printer',
  printerReady: 'Ready',
  fastPick: 'Fast Pick & Non-Barcode Items',
  fastPickHint: '(Produce, Loose Bakery & Packaging)',
  noCategoryItems: 'No items in this category.',
  settlement: 'Settlement & Pay',
  itemsUnits: (items: number, units: number) => `${items} Items / ${units} Units`,
  subtotal: 'Subtotal (Taxable + Base)',
  billDiscount: 'Scheme & Bill Discount',
  discountPct: 'Bill discount %',
  cgst: 'CGST',
  sgst: 'SGST',
  igst: 'IGST',
  cess: 'Cess',
  rounding: 'Rounding Adjustment',
  netPayable: 'NET AMOUNT PAYABLE',
  inclusiveGst: 'Inclusive of all GST',
  paymentMethod: 'Payment Method (F9)',
  tendered: 'Tendered Cash (₹)',
  changeDue: 'Change Due (₹)',
  reference: 'Reference No. (optional)',
  khataNeedsCustomer: 'Select a customer who is allowed credit to bill on Khata.',
  khataBalance: 'Full amount goes on the customer\'s Khata.',
  shortTender: 'Tendered cash is less than the amount payable.',
  save: 'Save & Print Invoice (F10)',
  saving: 'Saving…',
  hold: 'Hold Bill (F6)',
  void: 'Void (Esc)',
  confirmVoid: 'Clear every item from this bill?',
  billSaved: (billNum: string) => `Bill ${billNum}.`,
  change: (amount: string) => `Return ${amount} change.`,
  shortcutsTitle: 'Keyboard shortcuts',
  billHeld: 'Bill held. Recall it any time from Recall Held Bill.',
  heldName: (n: number) => `Held bill ${n}`,
  heldSummary: (lines: number, total: string) => `${lines} items · ${total}`,
  receiptTitle: 'TAX INVOICE',
  receiptBillNo: 'Bill No',
  receiptDate: 'Date',
  receiptCustomer: 'Customer',
  receiptItem: 'Item',
  receiptQty: 'Qty',
  receiptRate: 'Rate',
  receiptAmount: 'Amount',
  receiptTotal: 'Total',
  receiptPaid: 'Paid',
  receiptChange: 'Change',
  receiptThanks: 'Thank you for shopping with us!',
} as const;
