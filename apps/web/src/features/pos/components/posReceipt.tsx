"use client";

import { createPortal } from "react-dom";
import { formatRupees, POS_TEXT, toPaise } from "@zimple/shared";
import type { BillPrint } from "@/services/salesService";
import { formatAmount } from "../lib/formatAmount";
import { formatQty } from "../lib/formatQty";

/**
 * 80 mm thermal receipt from GET /sales-registers/:id/print. It is hidden on screen; when printing, the
 * `pos-receipt` rule in globals.css hides the rest of the page so only this prints.
 */
export function PosReceipt({ print }: { print: BillPrint }) {
  const { seller, bill } = print;
  return createPortal(
    <div className="pos-receipt hidden w-[80mm] p-2 font-mono text-[11px] leading-4 text-black print:block">
      <p className="text-center text-sm font-bold">{seller.business_name}</p>
      <p className="text-center">{[seller.address, seller.city, seller.pin].filter(Boolean).join(", ")}</p>
      {seller.gstin && <p className="text-center">GSTIN: {seller.gstin}</p>}
      <p className="my-1 border-y border-dashed border-black py-0.5 text-center font-bold">
        {POS_TEXT.receiptTitle} ({print.copy})
      </p>
      <p>{POS_TEXT.receiptBillNo}: {bill.bill_num}</p>
      <p>{POS_TEXT.receiptDate}: {new Date(bill.sale_date_time).toLocaleString("en-IN")}</p>
      {bill.customer_name && <p>{POS_TEXT.receiptCustomer}: {bill.customer_name}</p>}
      <table className="my-1 w-full border-y border-dashed border-black">
        <thead>
          <tr>
            <th className="text-left">{POS_TEXT.receiptItem}</th>
            <th className="text-right">{POS_TEXT.receiptQty}</th>
            <th className="text-right">{POS_TEXT.receiptRate}</th>
            <th className="text-right">{POS_TEXT.receiptAmount}</th>
          </tr>
        </thead>
        <tbody>
          {bill.lines.map((line) => (
            <tr key={line.id}>
              <td>{line.item_name}</td>
              <td className="text-right">{formatQty(Number.parseFloat(line.item_qty))}</td>
              <td className="text-right">{line.item_sale_rate}</td>
              <td className="text-right">{line.item_row_total}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {print.tax_summary.map((slab) => (
        <p key={slab.gst_rate} className="flex justify-between">
          <span>GST {Number.parseFloat(slab.gst_rate)}% on {formatAmount(slab.taxable_value)}</span>
          <span>{formatRupees(toPaise(slab.cgst_amount) + toPaise(slab.sgst_amount) + toPaise(slab.igst_amount))}</span>
        </p>
      ))}
      <p className="mt-1 flex justify-between border-t border-dashed border-black pt-1 text-sm font-bold">
        <span>{POS_TEXT.receiptTotal}</span>
        <span>{formatAmount(bill.total_amount)}</span>
      </p>
      <p className="flex justify-between">
        <span>{POS_TEXT.receiptPaid}</span>
        <span>{formatAmount(bill.paid_amount)}</span>
      </p>
      {toPaise(bill.change_returned) > 0 && (
        <p className="flex justify-between">
          <span>{POS_TEXT.receiptChange}</span>
          <span>{formatAmount(bill.change_returned)}</span>
        </p>
      )}
      <p className="mt-2 text-center">{POS_TEXT.receiptThanks}</p>
    </div>,
    document.body,
  );
}
