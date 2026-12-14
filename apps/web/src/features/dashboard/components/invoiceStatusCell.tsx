import { Ban, Clock, QrCode } from "lucide-react";
import type { InvoiceStatus } from "../lib/dashboardTypes";
import { Pill } from "@/components/layout/pill";

/** Status / Dispatch cell: e-way or paid badge with a note, UPI badge, or credit-due badge. */
export function InvoiceStatusCell({ status }: { status: InvoiceStatus }) {
  switch (status.kind) {
    case "eway":
    case "paid":
      return (
        <div className="flex flex-col items-center gap-1">
          <Pill tone="mint" rounded="full" className={status.kind === "eway" ? "max-w-28 gap-2 px-3 py-1.5 text-center leading-4" : "px-2 py-1"}>
            <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-success" />
            {status.label}
          </Pill>
          {status.note && <span className="max-w-28 text-center text-2xs text-muted-foreground">{status.note}</span>}
        </div>
      );
    case "upi":
      return (
        <Pill tone="indigo" rounded="full" className="px-2.5 py-1 font-semibold">
          <QrCode aria-hidden className="size-3" />
          {status.label}
        </Pill>
      );
    case "credit":
      return (
        <Pill tone="caution" rounded="full" className="max-w-28 gap-2 px-3 py-1.5 text-center leading-4">
          <Clock aria-hidden className="size-3 shrink-0" />
          {status.label}
        </Pill>
      );
    case "cancelled":
      return (
        <Pill tone="danger" rounded="full" className="px-2.5 py-1 font-semibold">
          <Ban aria-hidden className="size-3" />
          {status.label}
        </Pill>
      );
  }
}
