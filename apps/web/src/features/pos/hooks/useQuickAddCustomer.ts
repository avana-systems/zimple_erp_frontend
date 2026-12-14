"use client";

import { useMutation } from "@tanstack/react-query";
import { customerService } from "@/services/customerService";
import { toBillCustomer } from "../lib/toBillCustomer";
import { usePosBill } from "./usePosBill";

/** Saves a new customer from just a name and phone, and puts them on the bill. */
export function useQuickAddCustomer() {
  const { dispatch } = usePosBill();

  return useMutation({
    mutationFn: (body: { customer_name: string; customer_phone: string }) => customerService.quickAdd(body),
    onSuccess: (customer) => dispatch({ type: "setCustomer", customer: toBillCustomer(customer) }),
  });
}
