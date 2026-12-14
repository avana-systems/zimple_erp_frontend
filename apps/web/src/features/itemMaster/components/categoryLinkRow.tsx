"use client";

import { Trash2 } from "lucide-react";
import { ITEM_TEXT } from "@zimple/shared";
import { Pill } from "@/components/layout/pill";
import { useItemCategories } from "@/features/pos/hooks/useItemCategories";
import { cn } from "@/lib/utils/cn";
import { useItemGroups } from "../hooks/useItemGroups";
import { useItemSubGroups } from "../hooks/useItemSubGroups";
import { LabeledField } from "@/components/form/labeledField";
import { FormSelect } from "@/components/form/formSelect";

type CategoryValue = { item_category_id: string; item_group_id: string; item_sub_group_id: string };

type CategoryLinkRowProps = {
  rowId: string;
  primary: boolean;
  value: CategoryValue;
  onChange: (patch: Partial<CategoryValue>) => void;
  onRemove?: () => void;
};

/** One category tree: Category → Group → Sub-Group, tagged PRIMARY or SECONDARY; picking a parent clears its children. */
export function CategoryLinkRow({ rowId, primary, value, onChange, onRemove }: CategoryLinkRowProps) {
  const categories = useItemCategories().data ?? [];
  const groups = useItemGroups(value.item_category_id).data ?? [];
  const subGroups = useItemSubGroups(value.item_group_id).data ?? [];

  return (
    <div className={cn("flex flex-col gap-3 rounded-lg border p-3", primary ? "border-primary/40 bg-muted/40" : "border-border")}>
      <div className="flex items-center justify-between">
        <Pill tone={primary ? "indigo" : "soft"}>{primary ? ITEM_TEXT.primary : ITEM_TEXT.secondary}</Pill>
        {onRemove && (
          <button
            type="button"
            aria-label={ITEM_TEXT.removeLink}
            onClick={onRemove}
            className="rounded-md p-1.5 text-muted-foreground hover:bg-danger-soft hover:text-destructive"
          >
            <Trash2 aria-hidden className="size-3.5" />
          </button>
        )}
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        <LabeledField htmlFor={`${rowId}Category`} label={ITEM_TEXT.itemCategory} required={primary}>
          <FormSelect
            id={`${rowId}Category`}
            options={categories.map((c) => ({ value: c.id, label: c.item_category_name }))}
            placeholder={ITEM_TEXT.select}
            value={value.item_category_id}
            onChange={(e) => onChange({ item_category_id: e.target.value, item_group_id: "", item_sub_group_id: "" })}
          />
        </LabeledField>
        <LabeledField htmlFor={`${rowId}Group`} label={ITEM_TEXT.itemGroup} required={primary && groups.length > 0}>
          <FormSelect
            id={`${rowId}Group`}
            options={groups.map((g) => ({ value: g.id, label: g.item_group_name }))}
            placeholder={ITEM_TEXT.select}
            value={value.item_group_id}
            disabled={!value.item_category_id}
            onChange={(e) => onChange({ item_group_id: e.target.value, item_sub_group_id: "" })}
          />
        </LabeledField>
        <LabeledField htmlFor={`${rowId}SubGroup`} label={ITEM_TEXT.subGroup}>
          <FormSelect
            id={`${rowId}SubGroup`}
            options={subGroups.map((s) => ({ value: s.id, label: s.item_sub_group_name }))}
            placeholder={ITEM_TEXT.select}
            value={value.item_sub_group_id}
            disabled={!value.item_group_id}
            onChange={(e) => onChange({ item_sub_group_id: e.target.value })}
          />
        </LabeledField>
      </div>
    </div>
  );
}
