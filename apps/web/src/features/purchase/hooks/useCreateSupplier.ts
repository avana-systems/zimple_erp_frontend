"use client";

import { useMutation } from "@tanstack/react-query";
import { purchaseService, type CreateSupplierRequest } from "@/services/purchaseService";
import { usePurchaseBill } from "./usePurchaseBill";

/** Adds a supplier and puts it on the bill. */
export function useCreateSupplier() {
  const { dispatch } = usePurchaseBill();
  return useMutation({
    mutationFn: (body: CreateSupplierRequest) => purchaseService.createSupplier(body),
    onSuccess: (supplier) => dispatch({ type: "setSupplier", supplierId: supplier.id }),
  });
}
