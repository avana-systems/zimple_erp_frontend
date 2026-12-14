import type { PosPaymentType } from "@zimple/shared";

/** How the customer is paying: method, cash handed over (paise) and an optional UPI/card reference. */
export type BillPayment = { type: PosPaymentType; tenderedPaise: number; reference: string };
