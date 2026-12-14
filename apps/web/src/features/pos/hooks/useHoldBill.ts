"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { POS_TEXT, toRupeeString } from "@zimple/shared";
import { salesService } from "@/services/salesService";
import { formatQty } from "../lib/formatQty";
import { POS_QUERY_KEYS } from "../lib/posQueryKeys";
import { useHeldBills } from "./useHeldBills";
import { usePosBill } from "./usePosBill";
import { usePosCounter } from "./usePosCounter";

/** Parks the cart as a held bill (re-holding a recalled bill replaces it) and empties the cart. */
export function useHoldBill() {
  const queryClient = useQueryClient();
  const { bill, dispatch } = usePosBill();
  const counter = usePosCounter().data;
  const heldCount = useHeldBills().data?.length ?? 0;

  return useMutation({
    mutationFn: async () => {
      if (!counter) throw new Error("No POS counter");
      const ref = bill.heldRef ?? crypto.randomUUID();
      return salesService.holdBill(ref, {
        location_master_id: counter.location_master_id,
        counter_master_id: counter.id,
        ...(bill.customer?.id ? { customer_master_id: bill.customer.id } : {}),
        pending_bill_name: bill.customer?.name || POS_TEXT.heldName(heldCount + 1),
        lines: bill.lines.map((line) => ({
          item_master_id: line.itemId,
          ...(line.lotId ? { item_child_barcode_id: line.lotId } : {}),
          item_qty: formatQty(line.qty),
          item_sale_rate: toRupeeString(line.ratePaise),
        })),
      });
    },
    onSuccess: () => {
      dispatch({ type: "clear" });
      if (counter) queryClient.invalidateQueries({ queryKey: POS_QUERY_KEYS.heldBills(counter.id) });
    },
  });
}
