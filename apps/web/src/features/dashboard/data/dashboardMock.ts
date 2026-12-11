/**
 * Mock data for the Dashboard, copied from the Figma frame.
 * Replace each block with an API call once the backend exists; the shapes are the contract.
 */

export type Tone = "mint" | "indigo" | "caution" | "danger" | "soft";

/** Still mock: no notifications API yet. Name and role now come from GET /me (HeaderUser). */
export const CURRENT_USER = {
  notifications: 4,
} as const;

/** Still mock: no API for these yet. GSTIN and business name now come from the backend (headerBusiness.tsx). */
export const COMPANY = {
  edition: "Enterprise Edition v4.2",
  financialYear: "FY 2024-25 (Q3)",
  gstnStatus: "GSTN Active / E-Invoice Sync OK",
} as const;

export const NAV_ITEMS = [
  "Dashboard",
  "Sales",
  "Purchase Management",
  "Inventory Management",
  "Accounting",
  "Customer Management",
  "Reports",
  "Settings",
] as const;

export const OPERATIONS_BAR = {
  operations: { label: "Selected Operations", value: "Connaught Place Main Hub + 3 Depots" },
  period: { label: "Accounting Period", value: "1 Dec - 26 Dec 2024 (Q3 FY25)" },
  sync: { label: "NIC Portal Synced", time: "14:02:18 IST" },
  eWayCompliance: "E-Way Bill: 98.4% Compliant",
  gstr1: { label: "GSTR-1 Ready", month: "DEC" },
} as const;

export const ITC_ALERT = {
  title: "ITC Reconciliation Alert:",
  message: "2B vs Purchase Register mismatch detected of",
  amount: "₹48,200",
  detail: "(3 Vendor Invoices missing on GST Portal: Om Sai Logistics, Kalka Packaging)",
  action: "Resolve ITC Mismatch",
  gstr3b: { label: "GSTR-3B:", status: "FILED (20-Dec)" },
} as const;

export type KpiRow = { label: string; value: string; tone?: "danger" | "success" | "caution" | "indigo"; dot?: string; badge?: Tone };

export const KPIS = {
  sales: {
    title: "Gross Sales (Today)",
    badge: { text: "14.2%", tone: "mint" as Tone, trend: true },
    value: "₹18,42,850",
    caption: "vs ₹16,13,700 prev. Thursday",
    rows: [
      { label: "UPI / QR", value: "₹9.20L (50%)", dot: "bg-primary-strong" },
      { label: "B2B Credit", value: "₹5.42L (29%)", dot: "bg-success" },
      { label: "Cash / POS", value: "₹3.80L (21%)", dot: "bg-caution" },
    ] satisfies KpiRow[],
    footer: { label: "Tax (CGST+SGST):", value: "₹2,46,800", tone: "indigo" } satisfies KpiRow,
  },
  purchases: {
    title: "Inward & Purchases",
    badge: { text: "34 Consignments", tone: "indigo" as Tone },
    value: "₹12,18,400",
    caption: "MTD: ₹3.42 Cr verified",
    rows: [
      { label: "Pending GRN QA:", value: "3 Batches", badge: "caution" },
      { label: "Avg Gate-In Time:", value: "18 mins" },
      { label: "Purchase Return (RTV):", value: "₹34,120", tone: "danger" },
    ] satisfies KpiRow[],
    footer: { label: "ITC Available:", value: "₹1,94,800", tone: "success" } satisfies KpiRow,
  },
  margin: {
    title: "Gross Margin / Profit",
    badge: { text: "EBITDA +2.4%", tone: "mint" as Tone },
    value: "₹3,84,200",
    caption: "Realized Margin: 20.85%",
    progress: 72,
    rows: [
      { label: "FMCG Retail Margin:", value: "18.4%" },
      { label: "Wholesale / Bulk:", value: "9.8%" },
      { label: "Pharma / Personal:", value: "28.2%", tone: "success" },
    ] satisfies KpiRow[],
  },
  debtors: {
    title: "Sundry Debtors",
    badge: { text: "₹8.40L >30d", tone: "danger" as Tone },
    value: "₹42,65,000",
    caption: "88 Total active party ledgers",
    rows: [
      { label: "Due in <15 days:", value: "₹24.10L" },
      { label: "Due 16-30 days:", value: "₹10.15L", tone: "caution" },
    ] satisfies KpiRow[],
    action: "Broadcast WhatsApp Reminders",
  },
  creditors: {
    title: "Sundry Creditors",
    badge: { text: "42 Suppliers", tone: "soft" as Tone },
    value: "₹28,90,500",
    caption: "₹6,15,000 Due this week",
    rows: [
      { label: "ITC Hold / Blocked:", value: "₹62,400", tone: "danger" },
      { label: "Next Bank Payout:", value: "Tomorrow 11 AM" },
    ] satisfies KpiRow[],
    action: "Initiate Bulk NEFT/RTGS",
  },
} as const;

export type BranchHealth = "optimal" | "review";

export const BRANCHES = [
  {
    name: "Connaught Place Main Hub",
    region: "NORTH",
    gstin: "07AAACB2143D1ZT",
    state: "Delhi DL",
    target: "₹9.50L / day",
    achieved: "108% Achieved",
    onTrack: true,
    revenue: "₹2.45 Cr",
    tax: "₹39.24L",
    stockTurn: "6.4x",
    outstanding: "₹14.80L",
    outstandingHigh: true,
    health: "optimal" as BranchHealth,
  },
  {
    name: "Bhiwandi Central Depot",
    region: "WEST",
    gstin: "27AAACB2143D1Z4",
    state: "Maharashtra MH",
    target: "₹7.20L / day",
    achieved: "96.4% Achieved",
    onTrack: true,
    revenue: "₹1.88 Cr",
    tax: "₹30.12L",
    stockTurn: "5.8x",
    outstanding: "₹12.20L",
    outstandingHigh: false,
    health: "optimal" as BranchHealth,
  },
  {
    name: "Bengaluru South Hub",
    region: "SOUTH",
    gstin: "29AAACB2143D1ZU",
    state: "Karnataka KA",
    target: "₹5.00L / day",
    achieved: "84.2% Achieved",
    onTrack: false,
    revenue: "₹1.14 Cr",
    tax: "₹18.25L",
    stockTurn: "4.1x",
    outstanding: "₹9.65L",
    outstandingHigh: true,
    health: "review" as BranchHealth,
  },
  {
    name: "Ahmedabad Sanand Depot",
    region: "GUJ",
    gstin: "24AAACB2143D1ZE",
    state: "Gujarat GJ",
    target: "₹3.80L / day",
    achieved: "102.5% Achieved",
    onTrack: true,
    revenue: "₹98.50L",
    tax: "₹15.76L",
    stockTurn: "5.2x",
    outstanding: "₹6.00L",
    outstandingHigh: false,
    health: "optimal" as BranchHealth,
  },
];

export type InvoiceStatus =
  | { kind: "eway"; label: string; note: string }
  | { kind: "paid"; label: string; note: string }
  | { kind: "upi"; label: string }
  | { kind: "credit"; label: string };

export const INVOICES: {
  number: string;
  type: string;
  party: string;
  partyNote: string;
  hsn: string;
  pos: string;
  taxable: string;
  gst: string[];
  gstHighlight?: string;
  total: string;
  status: InvoiceStatus;
}[] = [
  {
    number: "INV-2024-8842",
    type: "B2B Tax Invoice",
    party: "Vardhman Supermarkets LLP",
    partyNote: "07AABCV9912K1Z9",
    hsn: "HSN: 8471, 8528",
    pos: "POS: 07 (Delhi)",
    taxable: "₹2,84,000",
    gst: ["CGST: ₹25,560", "SGST: ₹25,560"],
    total: "₹3,35,120",
    status: { kind: "eway", label: "E-Way Generated", note: "EWB: 4810-9281-3049" },
  },
  {
    number: "INV-2024-8841",
    type: "Inter-State B2B",
    party: "Apex BioCare Maharashtra",
    partyNote: "27AAHCA4120L1ZG",
    hsn: "HSN: 3004, 3808",
    pos: "POS: 27 (MH)",
    taxable: "₹5,10,000",
    gst: ["IGST (12%): ₹61,200"],
    gstHighlight: "TCS 0.1% Applied",
    total: "₹5,71,710",
    status: { kind: "paid", label: "Paid via NEFT", note: "IRN Ack: 182390123" },
  },
  {
    number: "INV-2024-8840",
    type: "Retail POS (Counter 04)",
    party: "Walk-in Customer B2C",
    partyNote: "Consumer • Unregistered",
    hsn: "HSN: 2106, 1905",
    pos: "POS: 07 (Delhi)",
    taxable: "₹14,500",
    gst: ["CGST: ₹870", "SGST: ₹870"],
    total: "₹16,240",
    status: { kind: "upi", label: "UPI Instant" },
  },
  {
    number: "INV-2024-8839",
    type: "B2B Credit Invoice",
    party: "Shree Ganesh Traders",
    partyNote: "07AABCS1289P1Z2",
    hsn: "HSN: 8415",
    pos: "POS: 07 (Delhi)",
    taxable: "₹1,95,000",
    gst: ["CGST: ₹27,300", "SGST: ₹27,300"],
    total: "₹2,49,600",
    status: { kind: "credit", label: "15D Credit Term" },
  },
];

export const INVOICE_SUMMARY = "Showing 4 of 248 invoices processed today";

export const STOCK_WARNINGS = {
  count: "5 SKUs",
  items: [
    {
      name: "Fortune Sunlite Oil 1L Pouch",
      level: "Critical" as const,
      sku: "SKU: ED-OIL-091 • HSN: 1512",
      onHand: "42 units",
      minBuffer: "250 units",
      leadTime: "3 Days",
      supplier: "Supplier: Adani Wilmar Hub",
    },
    {
      name: "Basmati Rozana 5kg Premium",
      level: "Warning" as const,
      sku: "SKU: RC-BAS-004 • HSN: 1006",
      onHand: "110 units",
      minBuffer: "300 units",
      leadTime: "2 Days",
      supplier: "Supplier: KRBL Limited",
    },
  ],
};

export const EXPIRING_BATCHES = {
  atRisk: "₹1,84,500 At Risk",
  items: [
    {
      name: "Amul Pure Ghee 1L Tin",
      expires: "Expires in 28d",
      urgent: true,
      batch: "AG-4401",
      mrp: "₹640",
      stock: "148 tins",
      note: { kind: "discount" as const, text: "Auto-discount 15% applied" },
      action: "Push to B2B Sale",
    },
    {
      name: "Dettol Antiseptic Liquid 500ml",
      expires: "Expires in 54d",
      urgent: false,
      batch: "RB-8921",
      mrp: "₹210",
      stock: "320 btls",
      note: { kind: "return" as const, text: "Eligible for Supplier Return" },
      action: "Initiate RTV",
    },
  ],
};

export const QUICK_ACTIONS = [
  { id: "pos", title: "Fast GST POS", subtitle: "F8 Shortcut" },
  { id: "audit", title: "Physical Audit", subtitle: "Scan Barcode" },
  { id: "voucher", title: "Voucher Entry", subtitle: "Debit/Credit Note" },
  { id: "eway", title: "Bulk E-Way Bill", subtitle: "NIC Batch Sync" },
] as const;

export const FOOTER_STATUS = {
  sync: "E-Way Bill & E-Invoice Synced (2m ago)",
  terminal: "POS Terminal 04 - Shift A",
  support: "Support Hotline: 1800-200-ERP",
  server: "Server: Central India (Primary DC)",
} as const;
