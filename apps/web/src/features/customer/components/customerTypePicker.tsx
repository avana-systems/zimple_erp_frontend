"use client";

import type { LucideIcon } from "lucide-react";
import { Building2, Landmark, ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import type { CustomerOptions, CustomerType } from "@/services/customerService";

const ICONS: Record<CustomerType, LucideIcon> = { b2b_wholesale: Building2, b2c_retail: ShoppingBag, institutional: Landmark };

type CustomerTypePickerProps = { types: CustomerOptions["customer_types"]; value: CustomerType; onChange: (type: CustomerType) => void };

/** Three radio cards: B2B Wholesale, B2C Retail, Institutional / Govt, each with its hint. */
export function CustomerTypePicker({ types, value, onChange }: CustomerTypePickerProps) {
  return (
    <div role="radiogroup" className="grid gap-3 md:grid-cols-3">
      {types.map((type) => {
        const Icon = ICONS[type.value];
        const checked = type.value === value;
        return (
          <button
            key={type.value}
            type="button"
            role="radio"
            aria-checked={checked}
            onClick={() => onChange(type.value)}
            className={cn("flex flex-col gap-1.5 rounded-lg border p-3 text-left", checked ? "border-primary bg-muted/50" : "border-transparent bg-secondary hover:border-border")}
          >
            <span className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <Icon aria-hidden className="size-4 text-primary" />
                {type.label}
              </span>
              <span aria-hidden className={cn("flex size-4 items-center justify-center rounded-full", checked ? "bg-primary" : "bg-border")}>
                {checked && <span className="size-1.5 rounded-full bg-white" />}
              </span>
            </span>
            <span className="text-3xs leading-4 text-muted-foreground">{type.hint}</span>
          </button>
        );
      })}
    </div>
  );
}
