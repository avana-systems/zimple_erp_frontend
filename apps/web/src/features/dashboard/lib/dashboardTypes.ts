import type { Tone } from "@/components/layout/pill";

/** Label/value line inside a KPI card's details box. */
export type KpiRowData = { label: string; value: string; tone?: "danger" | "success" | "caution" | "indigo"; dot?: string; badge?: Tone };

/** Badge at the top right of a KPI card. */
export type KpiBadge = { text: string; tone: Tone; trend?: boolean };

/** What the Status / Dispatch cell of the sales feed shows. */
export type InvoiceStatus =
  | { kind: "eway"; label: string; note: string }
  | { kind: "paid"; label: string; note: string }
  | { kind: "upi"; label: string }
  | { kind: "credit"; label: string }
  | { kind: "cancelled"; label: string };
