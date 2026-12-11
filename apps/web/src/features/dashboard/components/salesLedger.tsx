import { ReceiptText } from "lucide-react";
import { INVOICE_SUMMARY, INVOICES } from "../data/dashboardMock";
import { InvoiceStatusCell } from "./invoiceStatusCell";
import { Panel } from "./panel";
import { PanelHeader } from "./panelHeader";
import { SoftButton } from "./softButton";
import { TableHeading } from "./tableHeading";

/** Latest invoices with HSN, tax split, total and e-invoice / payment status. */
export function SalesLedger() {
  return (
    <Panel>
      <PanelHeader
        icon={<ReceiptText aria-hidden className="size-5 text-primary" />}
        title="Live Sales Ledger & GST E-Invoice Feed"
        subtitle="High-speed audit trail for B2B consignments and point-of-sale entries"
        actions={
          <>
            <span className="text-xs leading-4 font-medium text-muted-foreground">IRN Status: Live</span>
            <SoftButton className="text-xs leading-4">Filter by HSN</SoftButton>
          </>
        }
      />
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
            {INVOICES.map((invoice) => (
              <tr key={invoice.number} className="align-middle">
                <td className="px-3 py-3">
                  <a href="#" className="text-body-sm font-bold text-primary-strong hover:underline">
                    {invoice.number}
                  </a>
                  <p className="text-2xs font-semibold text-muted-foreground">{invoice.type}</p>
                </td>
                <td className="px-3 py-3">
                  <p className="text-body-sm font-medium text-foreground">{invoice.party}</p>
                  <p className="text-2xs text-muted-foreground">{invoice.partyNote}</p>
                </td>
                <td className="px-3 py-3 text-xs leading-4 text-foreground">
                  <p>{invoice.hsn}</p>
                  <p className="font-semibold">{invoice.pos}</p>
                </td>
                <td className="px-3 py-3 text-right text-[13px] text-foreground">{invoice.taxable}</td>
                <td className="px-3 py-3 text-right text-2xs text-muted-foreground">
                  {invoice.gst.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                  {invoice.gstHighlight && <p className="font-semibold text-success">{invoice.gstHighlight}</p>}
                </td>
                <td className="px-3 py-3 text-right text-[13px] font-bold text-foreground">{invoice.total}</td>
                <td className="px-3 py-3 text-center">
                  <InvoiceStatusCell status={invoice.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <footer className="flex items-center justify-between gap-2 rounded-b-xl bg-secondary px-3 py-2">
        <p className="text-2xs font-semibold text-muted-foreground">{INVOICE_SUMMARY}</p>
        <div className="flex gap-2">
          <SoftButton>Previous</SoftButton>
          <SoftButton>Next</SoftButton>
        </div>
      </footer>
    </Panel>
  );
}
