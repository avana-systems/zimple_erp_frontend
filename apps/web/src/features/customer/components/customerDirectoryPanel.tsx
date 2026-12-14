"use client";

import { useState } from "react";
import { Search, UserPlus, Users } from "lucide-react";
import { CUSTOMER_TEXT, POS_SEARCH_DEBOUNCE_MS, type CustomerDirectoryTab } from "@zimple/shared";
import { Panel } from "@/components/layout/panel";
import { Skeleton } from "@/components/layout/skeleton";
import { PosInput } from "@/features/pos/components/posInput";
import { PosKbd } from "@/features/pos/components/posKbd";
import { useDebouncedValue } from "@/lib/hooks/useDebouncedValue";
import { toApiError } from "@/services/toApiError";
import { useCustomerList } from "../hooks/useCustomerList";
import { useCustomerSummary } from "../hooks/useCustomerSummary";
import { CUSTOMER_ELEMENT_IDS } from "../lib/customerElementIds";
import { CustomerCard } from "./customerCard";
import { CustomerDirectoryTabs } from "./customerDirectoryTabs";

type CustomerDirectoryPanelProps = { selectedId: string | null; onSelect: (id: string) => void; onNew: () => void };

/** Left "Customer Directory": registered count, New Customer [Ins], search [F2], type / credit tabs and the customer cards. */
export function CustomerDirectoryPanel({ selectedId, onSelect, onNew }: CustomerDirectoryPanelProps) {
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState<CustomerDirectoryTab>("all");
  const summary = useCustomerSummary();
  const list = useCustomerList(useDebouncedValue(search, POS_SEARCH_DEBOUNCE_MS), tab);
  const customers = list.data?.data ?? [];

  return (
    <div className="flex flex-col gap-3 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)]">
      <Panel className="flex flex-col gap-3 p-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h2 className="font-heading text-sm leading-5 font-semibold text-foreground">{CUSTOMER_TEXT.directory}</h2>
            <p className="text-3xs text-muted-foreground">{CUSTOMER_TEXT.registered(summary.data ? summary.data.all.toLocaleString("en-IN") : "…")}</p>
          </div>
          <span aria-hidden className="flex size-7 items-center justify-center rounded-lg bg-muted text-primary">
            <Users className="size-4" />
          </span>
        </div>
        <button
          type="button"
          onClick={onNew}
          className="flex items-center justify-between gap-2 rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-white hover:bg-primary-strong"
        >
          <span className="flex items-center gap-2">
            <UserPlus aria-hidden className="size-4" />
            {CUSTOMER_TEXT.newCustomer}
          </span>
          <PosKbd className="bg-white/20 text-white">INS</PosKbd>
        </button>
      </Panel>

      <Panel className="flex flex-col gap-2 p-3">
        <div className="relative">
          <Search aria-hidden className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
          <PosInput
            id={CUSTOMER_ELEMENT_IDS.directorySearch}
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={CUSTOMER_TEXT.searchPlaceholder}
            aria-label={CUSTOMER_TEXT.searchPlaceholder}
            className="pr-9 pl-8"
          />
          <PosKbd className="absolute top-1/2 right-2.5 -translate-y-1/2">F2</PosKbd>
        </div>
        <CustomerDirectoryTabs summary={summary.data} selected={tab} onSelect={setTab} />
      </Panel>

      <div className="-mr-2 flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto pr-2" aria-busy={list.isFetching}>
        {list.isPending && [0, 1, 2].map((n) => <Skeleton key={n} className="h-28 rounded-lg" />)}
        {list.error && <p className="text-2xs text-destructive">{toApiError(list.error).message}</p>}
        {list.isSuccess && customers.length === 0 && <p className="py-6 text-center text-2xs text-muted-foreground">{CUSTOMER_TEXT.noCustomers}</p>}
        {customers.map((customer) => (
          <CustomerCard key={customer.id} customer={customer} selected={customer.id === selectedId} onSelect={() => onSelect(customer.id)} />
        ))}
      </div>
    </div>
  );
}
