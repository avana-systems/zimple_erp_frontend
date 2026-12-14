import type { Customer } from "@/services/customerService";
import type { BillCustomer } from "./posTypes";

/** A saved customer as the POS bill holds it: 10-digit phone, one-line address. */
export function toBillCustomer(customer: Customer): BillCustomer {
  const address = [customer.customer_add1, customer.customer_add2, [customer.customer_city, customer.customer_pincode].filter(Boolean).join(" - ")]
    .filter(Boolean)
    .join(", ");
  return {
    id: customer.id,
    name: customer.customer_name,
    phone: (customer.customer_phone ?? "").replace(/^\+91/, ""),
    address: address || null,
    gstin: customer.customer_gstin,
    stateCode: customer.customer_state_code,
    allowCredit: customer.customer_allow_credit,
  };
}
