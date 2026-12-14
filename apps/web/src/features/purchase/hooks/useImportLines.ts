"use client";

import { useMutation } from "@tanstack/react-query";
import { purchaseService } from "@/services/purchaseService";
import { fromImportLine } from "../lib/fromImportLine";
import { usePurchaseBill } from "./usePurchaseBill";

type ImportSource = { kind: "challan" | "order"; id: string };

/** Replaces the grid with a GRN's lines or a PO's unbilled lines, and links the bill to it. */
export function useImportLines() {
  const { dispatch } = usePurchaseBill();
  return useMutation({
    mutationFn: ({ kind, id }: ImportSource) =>
      purchaseService.importLines(kind === "challan" ? { purchase_challan_register_id: id } : { purchase_order_register_id: id }),
    onSuccess: ({ header, lines }, { kind, id }) =>
      dispatch({
        type: "import",
        link: {
          kind,
          id,
          orderId: kind === "order" ? id : (header.purchase_order_register_id ?? ""),
          number: (kind === "challan" ? header.purchase_challan_no : header.purchase_order_no) ?? "",
        },
        lines: lines.map(fromImportLine),
      }),
  });
}
