"use client";

import { PURCHASE_TEXT } from "@zimple/shared";
import { PosFieldLabel } from "@/features/pos/components/posFieldLabel";
import { PosInput } from "@/features/pos/components/posInput";
import { usePurchaseBill } from "../hooks/usePurchaseBill";

/** The supplier's bill number and date, both needed to post the bill. */
export function SupplierBillFields() {
  const { bill, dispatch } = usePurchaseBill();
  return (
    <div className="grid grid-cols-2 gap-2">
      <div className="flex flex-col gap-1">
        <PosFieldLabel htmlFor="supplierBillNo">{PURCHASE_TEXT.supplierBillNo}</PosFieldLabel>
        <PosInput
          id="supplierBillNo"
          maxLength={30}
          placeholder={PURCHASE_TEXT.supplierBillNoPlaceholder}
          value={bill.invoiceNo}
          onChange={(e) => dispatch({ type: "setHeader", patch: { invoiceNo: e.target.value } })}
        />
      </div>
      <div className="flex flex-col gap-1">
        <PosFieldLabel htmlFor="supplierBillDate">{PURCHASE_TEXT.billDate}</PosFieldLabel>
        <PosInput
          id="supplierBillDate"
          type="date"
          required
          value={bill.invoiceDate}
          onChange={(e) => dispatch({ type: "setHeader", patch: { invoiceDate: e.target.value } })}
        />
      </div>
    </div>
  );
}
