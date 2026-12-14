"use client";

import { History } from "lucide-react";
import { CUSTOMER_TEXT } from "@zimple/shared";
import { Panel } from "@/components/layout/panel";
import { Skeleton } from "@/components/layout/skeleton";
import { formatRecordDate } from "@/lib/utils/formatRecordDate";
import { toApiError } from "@/services/toApiError";
import { useCustomerAudit } from "../hooks/useCustomerAudit";

/** Shows an audit value: empty → "—", objects as JSON. */
const show = (value: unknown) => (value === null || value === undefined || value === "" ? "—" : typeof value === "object" ? JSON.stringify(value) : String(value));

/** "View / Audit": every create, edit and GSTIN re-check with the fields that changed (from → to). */
export function CustomerAuditPanel({ customerId }: { customerId: string }) {
  const audit = useCustomerAudit(customerId, true);
  const entries = audit.data?.data ?? [];

  return (
    <Panel className="flex flex-col gap-3 p-4">
      <h2 className="flex items-center gap-2 font-heading text-sm font-semibold text-foreground">
        <History aria-hidden className="size-4 text-primary" />
        {CUSTOMER_TEXT.auditTitle}
      </h2>
      {audit.isPending && <Skeleton className="h-24 rounded-lg" />}
      {audit.error && <p className="text-2xs text-destructive">{toApiError(audit.error).message}</p>}
      {audit.isSuccess && entries.length === 0 && <p className="text-2xs text-muted-foreground">{CUSTOMER_TEXT.auditEmpty}</p>}
      <ol className="flex flex-col gap-2">
        {entries.map((entry) => (
          <li key={entry.id} className="flex flex-col gap-1.5 rounded-lg bg-secondary p-3">
            <p className="flex flex-wrap items-center justify-between gap-2 text-2xs">
              <span className="font-semibold text-foreground">{CUSTOMER_TEXT.auditActions[entry.action]}</span>
              <span className="text-muted-foreground">
                {formatRecordDate(entry.created_at)}
                {entry.created_by_name && ` · ${entry.created_by_name}`}
              </span>
            </p>
            {entry.changed_fields.length > 0 && (
              <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5 text-3xs">
                {entry.changed_fields.map((field) => (
                  <div key={field} className="contents">
                    <dt className="text-muted-foreground">{field.replace(/^customer_/, "").replaceAll("_", " ")}</dt>
                    <dd className="break-all text-foreground">
                      {show(entry.changes[field]?.from)} → <strong>{show(entry.changes[field]?.to)}</strong>
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </li>
        ))}
      </ol>
    </Panel>
  );
}
