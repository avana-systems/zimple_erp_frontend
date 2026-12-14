"use client";

import { X } from "lucide-react";
import { formatRupees, POS_TEXT, type SalesLineTax } from "@zimple/shared";
import { Pill } from "@/components/layout/pill";
import { formatExpiry } from "../lib/formatExpiry";
import type { CartLine } from "../lib/posTypes";
import { QtyStepper } from "./qtyStepper";

type CartRowProps = { index: number; line: CartLine; tax: SalesLineTax; onQty: (qty: number) => void; onRemove: () => void };

/** One cart line: code, name, HSN, lot, quantity, MRP (struck through when selling below it), rate, GST, taxable value and total. */
export function CartRow({ index, line, tax, onQty, onRemove }: CartRowProps) {
  const belowMrp = line.mrpPaise !== null && line.mrpPaise > line.ratePaise;

  return (
    <tr className="border-b border-border/60 align-middle last:border-0">
      <td className="px-2 py-2.5 text-2xs text-muted-foreground">{index + 1}</td>
      <td className="px-2 py-2.5 text-xs font-semibold text-foreground">{line.code ?? "—"}</td>
      <td className="max-w-56 px-2 py-2.5">
        <p className="truncate text-xs font-semibold text-foreground" title={line.name}>{line.name}</p>
        {line.description && <p className="truncate text-3xs text-muted-foreground">{line.description}</p>}
      </td>
      <td className="px-2 py-2.5 text-xs text-foreground">{line.hsn ?? "—"}</td>
      <td className="px-2 py-2.5 text-3xs leading-4 text-muted-foreground">
        {line.lotCode && <p className="font-semibold text-foreground">{line.lotCode}</p>}
        {line.expiry && <p>{POS_TEXT.expiry} {formatExpiry(line.expiry)}</p>}
        {!line.lotCode && !line.expiry && "—"}
      </td>
      <td className="px-2 py-2.5">
        <QtyStepper line={line} onChange={onQty} />
      </td>
      <td className="px-2 py-2.5 text-right text-xs text-muted-foreground">
        {line.mrpPaise === null ? "—" : <span className={belowMrp ? "line-through" : undefined}>{formatRupees(line.mrpPaise).slice(1)}</span>}
      </td>
      <td className="px-2 py-2.5 text-right text-xs font-semibold text-foreground">{formatRupees(line.ratePaise).slice(1)}</td>
      <td className="px-2 py-2.5 text-center">
        <Pill tone="indigo">{line.gstRate ? `${line.gstRate}%` : "0% Nil"}</Pill>
      </td>
      <td className="px-2 py-2.5 text-right text-xs text-foreground">{formatRupees(tax.taxable).slice(1)}</td>
      <td className="px-2 py-2.5 text-right text-xs font-bold text-foreground">{formatRupees(tax.total).slice(1)}</td>
      <td className="py-2.5 pr-2">
        <button type="button" aria-label={`${POS_TEXT.removeLine}: ${line.name}`} onClick={onRemove} className="flex size-6 items-center justify-center rounded text-muted-foreground hover:bg-danger-soft hover:text-danger-strong">
          <X aria-hidden className="size-3.5" />
        </button>
      </td>
    </tr>
  );
}
