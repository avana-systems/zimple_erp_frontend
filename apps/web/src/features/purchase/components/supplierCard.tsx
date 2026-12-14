"use client";

import { useState } from "react";
import { Info } from "lucide-react";
import { PURCHASE_TEXT } from "@zimple/shared";
import { Panel } from "@/components/layout/panel";
import { Skeleton } from "@/components/layout/skeleton";
import { PosPanelTitle } from "@/features/pos/components/posPanelTitle";
import { usePurchaseBill } from "../hooks/usePurchaseBill";
import { useSupplierPanel } from "../hooks/useSupplierPanel";
import { LedgerBalanceBox } from "./ledgerBalanceBox";
import { NewSupplierForm } from "./newSupplierForm";
import { NoSupplierCard } from "./noSupplierCard";
import { SupplierBillFields } from "./supplierBillFields";
import { SupplierDetails } from "./supplierDetails";
import { SupplierSearchField } from "./supplierSearchField";

/** Supplier: search (F3) or add a vendor; once chosen, its details, bill number / date and ledger balance. */
export function SupplierCard() {
  const { bill, dispatch } = usePurchaseBill();
  const panel = useSupplierPanel();
  const [adding, setAdding] = useState(false);
  const supplier = panel.data;

  return (
    <Panel className="flex flex-col gap-3 p-3">
      <PosPanelTitle
        title={PURCHASE_TEXT.supplier}
        titleAside={
          <span title={PURCHASE_TEXT.supplierInfo}>
            <Info aria-label={PURCHASE_TEXT.supplierInfo} className="size-3.5 text-primary" />
          </span>
        }
        aside={
          <span className="rounded-full bg-secondary px-2 py-0.5 text-3xs font-semibold text-muted-foreground">
            {supplier?.vendor_code ?? PURCHASE_TEXT.noVendorSelected}
          </span>
        }
      />
      {!bill.supplierId && !adding && (
        <>
          <SupplierSearchField />
          <NoSupplierCard onAdd={() => setAdding(true)} />
        </>
      )}
      {!bill.supplierId && adding && <NewSupplierForm onDone={() => setAdding(false)} />}
      {bill.supplierId && !supplier && <Skeleton className="h-20 rounded-lg" />}
      {supplier && (
        <>
          <SupplierDetails supplier={supplier} onRemove={() => dispatch({ type: "setSupplier", supplierId: null })} />
          <SupplierBillFields />
        </>
      )}
      <LedgerBalanceBox supplier={supplier} />
    </Panel>
  );
}
