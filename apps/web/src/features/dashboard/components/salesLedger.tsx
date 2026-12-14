"use client";

import { useState } from "react";
import { ReceiptText } from "lucide-react";
import { DASHBOARD_TEXT } from "@zimple/shared";
import { Panel } from "@/components/layout/panel";
import { useSalesFeed } from "../hooks/useSalesFeed";
import { formatAmount } from "../lib/formatAmount";
import { toGstLines } from "../lib/toGstLines";
import { toInvoiceStatus } from "../lib/toInvoiceStatus";
import { toInvoiceType } from "../lib/toInvoiceType";
import { toPanelMessage } from "../lib/toPanelMessage";
import { HsnFilter } from "./hsnFilter";
import { InvoiceStatusCell } from "./invoiceStatusCell";
import { PanelHeader } from "./panelHeader";
import { PanelMessage } from "./panelMessage";
import { SoftButton } from "./softButton";
import { TableHeading } from "./tableHeading";

/** The day's invoices with HSN, tax split, total and e-invoice / payment status, from GET /dashboard/sales-feed. */
export function SalesLedger() {
  const [page, setPage] = useState(1);
  const [hsn, setHsn] = useState("");
  const query = useSalesFeed(page, hsn);
  const bills = query.data?.data ?? [];
  const totalPages = query.data?.totalPages ?? 1;

  return (
    <Panel>
      <PanelHeader
        icon={<ReceiptText aria-hidden className="size-5 text-primary" />}
        title="Live Sales Ledger & GST E-Invoice Feed"
        subtitle="High-speed audit trail for B2B consignments and point-of-sale entries"
        actions={
          <>
            <span className="text-xs leading-4 font-medium text-muted-foreground">{DASHBOARD_TEXT.irnLive}</span>
            <HsnFilter
              value={hsn}
              onChange={(value) => {
                setHsn(value);
                setPage(1);
              }}
            />
          </>
        }
      />
      {bills.length === 0 ? (
        <PanelMessage>{toPanelMessage(query, DASHBOARD_TEXT.noBills)}</PanelMessage>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left">
            <thead className="bg-secondary">
              <tr>
                <TableHeading className="w-[110px]">Invoice # / Type</TableHeading>
                <TableHeading>Party / GSTIN</TableHeading>
                <TableHeading className="w-[100px]">HSN &amp; State</TableHeading>
                <TableHeading className="text-right">Taxable Val</TableHeading>
                <TableHeading className="text-right">GST Breakup</TableHeading>
                <TableHeading className="text-right">Total (₹)</TableHeading>
                <TableHeading className="text-center">Status / Dispatch</TableHeading>
              </tr>
            </thead>
            <tbody>
              {bills.map((bill) => (
                <tr key={bill.id} className="align-middle">
                  <td className="px-3 py-3">
                    <span className="text-body-sm font-bold text-primary-strong">{bill.bill_num}</span>
                    <p className="text-2xs font-semibold text-muted-foreground">{toInvoiceType(bill)}</p>
                  </td>
                  <td className="px-3 py-3">
                    <p className="text-body-sm font-medium text-foreground">{bill.customer_name ?? DASHBOARD_TEXT.walkIn}</p>
                    <p className="text-2xs text-muted-foreground">{bill.customer_gstin ?? DASHBOARD_TEXT.unregistered}</p>
                  </td>
                  <td className="px-3 py-3 text-xs leading-4 text-foreground">
                    {bill.hsn_codes?.length ? <p>HSN: {bill.hsn_codes.join(", ")}</p> : null}
                    {bill.place_of_supply && (
                      <p className="font-semibold">
                        POS: {bill.place_of_supply}
                        {bill.place_of_supply_name ? ` (${bill.place_of_supply_name})` : ""}
                      </p>
                    )}
                  </td>
                  <td className="px-3 py-3 text-right text-[13px] text-foreground">{formatAmount(bill.taxable_amount)}</td>
                  <td className="px-3 py-3 text-right text-2xs text-muted-foreground">
                    {toGstLines(bill).map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </td>
                  <td className="px-3 py-3 text-right text-[13px] font-bold text-foreground">{formatAmount(bill.total_amount)}</td>
                  <td className="px-3 py-3 text-center">
                    <InvoiceStatusCell status={toInvoiceStatus(bill)} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <footer className="flex items-center justify-between gap-2 rounded-b-xl bg-secondary px-3 py-2">
        <p className="text-2xs font-semibold text-muted-foreground">{query.data ? DASHBOARD_TEXT.showing(bills.length, query.data.total) : ""}</p>
        <div className="flex gap-2">
          <SoftButton disabled={page <= 1 || query.isFetching} onClick={() => setPage((p) => p - 1)}>
            {DASHBOARD_TEXT.previous}
          </SoftButton>
          <SoftButton disabled={page >= totalPages || query.isFetching} onClick={() => setPage((p) => p + 1)}>
            {DASHBOARD_TEXT.next}
          </SoftButton>
        </div>
      </footer>
    </Panel>
  );
}
