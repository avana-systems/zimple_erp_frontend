"use client";

import { useMutation } from "@tanstack/react-query";
import { customerService } from "@/services/customerService";
import { salesService } from "@/services/salesService";
import { toBillCustomer } from "../lib/toBillCustomer";
import { useCartLineBuilder } from "./useCartLineBuilder";
import { usePosBill } from "./usePosBill";

/** Loads a held bill into the cart (replacing what is there), with its customer. */
export function useRecallBill() {
  const { dispatch } = usePosBill();
  const buildLine = useCartLineBuilder();

  return useMutation({
    mutationFn: async (ref: string) => {
      const held = await salesService.heldBill(ref);
      const [lines, customer] = await Promise.all([
        Promise.all(
          held.lines.map((line) =>
            buildLine({
              itemId: line.item_master_id,
              qty: Number.parseFloat(line.item_qty),
              rate: line.item_sale_rate,
              lot: line.item_child_barcode_id ? { id: line.item_child_barcode_id, code: "", expiry: null, mrp: null, rate: line.item_sale_rate } : null,
              pinLot: !!line.item_child_barcode_id,
            }),
          ),
        ),
        held.customer_master_id ? customerService.get(held.customer_master_id) : Promise.resolve(null),
      ]);
      dispatch({ type: "load", lines, heldRef: ref, customer: customer ? toBillCustomer(customer) : null });
    },
  });
}
