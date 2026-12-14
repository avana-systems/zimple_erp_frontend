"use client";

import { useState } from "react";
import { Info, SquareUserRound } from "lucide-react";
import { POS_TEXT } from "@zimple/shared";
import { Panel } from "@/components/layout/panel";
import { usePosBill } from "../hooks/usePosBill";
import { CustomerDetails } from "./customerDetails";
import { CustomerSearchField } from "./customerSearchField";
import { CustomerTypeRow } from "./customerTypeRow";
import { NewCustomerForm } from "./newCustomerForm";
import { NoCustomerCard } from "./noCustomerCard";
import { PosPanelTitle } from "./posPanelTitle";

/**
 * Customer on the bill. With none picked the bill is for a walk-in customer: search by mobile or name (F3),
 * or add a new customer. A picked customer shows their mobile, name and billing address.
 */
export function CustomerPanel() {
  const { bill, dispatch } = usePosBill();
  const [adding, setAdding] = useState(false);
  const customer = bill.customer;

  return (
    <Panel className="flex flex-col gap-2.5 p-3">
      <PosPanelTitle
        icon={<SquareUserRound className="size-4" />}
        title={POS_TEXT.customer}
        titleAside={<Info aria-hidden className="size-3 text-muted-foreground" />}
        aside={!customer && <span className="rounded-full bg-secondary px-2 py-0.5 text-3xs font-medium text-muted-foreground">{POS_TEXT.walkInGuest}</span>}
      />
      {customer ? (
        <CustomerDetails customer={customer} onRemove={() => dispatch({ type: "setCustomer", customer: null })} />
      ) : adding ? (
        <NewCustomerForm onCancel={() => setAdding(false)} />
      ) : (
        <>
          <CustomerSearchField />
          <NoCustomerCard onAdd={() => setAdding(true)} />
          <CustomerTypeRow type={POS_TEXT.walkInCustomer} />
        </>
      )}
    </Panel>
  );
}
