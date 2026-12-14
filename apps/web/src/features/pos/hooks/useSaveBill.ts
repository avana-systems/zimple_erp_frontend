"use client";

import { useRef } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { salesService } from "@/services/salesService";
import type { BillPayment } from "../lib/billPayment";
import { POS_QUERY_KEYS } from "../lib/posQueryKeys";
import { toCreateBillRequest } from "../lib/toCreateBillRequest";
import { useBillTotals } from "./useBillTotals";
import { useModesOfPayment } from "./useModesOfPayment";
import { usePosBill } from "./usePosBill";
import { usePosCounter } from "./usePosCounter";

/**
 * Saves the bill (posted at once) and loads its print copy. One idempotency key is kept until the bill
 * saves, so pressing save again after a timeout never bills twice. The cart is cleared on success.
 */
export function useSaveBill() {
  const queryClient = useQueryClient();
  const { bill, dispatch } = usePosBill();
  const counter = usePosCounter().data;
  const modes = useModesOfPayment().data ?? [];
  const { totals } = useBillTotals();
  const clientBillUuid = useRef<string | null>(null);

  return useMutation({
    mutationFn: async (payment: BillPayment) => {
      if (!counter) throw new Error("No POS counter");
      clientBillUuid.current ??= crypto.randomUUID();
      const saved = await salesService.createBill(
        toCreateBillRequest(bill, payment, { counter, modes, payablePaise: totals.payable, discountPaise: totals.otherDiscounts, clientBillUuid: clientBillUuid.current }),
      );
      const print = await salesService.print(saved.id);
      return { saved, print };
    },
    onSuccess: () => {
      clientBillUuid.current = null;
      dispatch({ type: "clear" });
      if (counter) {
        queryClient.invalidateQueries({ queryKey: POS_QUERY_KEYS.syncStatus(counter.id) });
        queryClient.invalidateQueries({ queryKey: POS_QUERY_KEYS.heldBills(counter.id) });
      }
      // Stock changed: search results must show the new on-hand.
      queryClient.invalidateQueries({ queryKey: ["pos", "productSearch"] });
    },
  });
}
