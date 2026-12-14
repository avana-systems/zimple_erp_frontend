"use client";

import { FolderTree, GitBranchPlus, Plus } from "lucide-react";
import { ITEM_TEXT } from "@zimple/shared";
import { useItemEditor } from "../hooks/useItemEditor";
import { CategoryLinkRow } from "./categoryLinkRow";
import { FormSection } from "@/components/form/formSection";

/** 03. The primary category tree and any secondary trees ("Map Item to Another Category / Sub-Group"). */
export function CategorySection() {
  const { state, dispatch } = useItemEditor();
  const form = state.form;
  const addLink = () => dispatch({ type: "addSecondary" });

  return (
    <FormSection number="03" icon={<FolderTree className="size-4" />} title={ITEM_TEXT.categoryTitle} hint={ITEM_TEXT.categoryHint}>
      <CategoryLinkRow
        rowId="primaryCategory"
        primary
        value={form}
        onChange={(patch) => dispatch({ type: "patch", patch })}
      />
      {form.secondary.map((row) => (
        <CategoryLinkRow
          key={row.key}
          rowId={`link${row.key}`}
          primary={false}
          value={row}
          onChange={(patch) => dispatch({ type: "updateSecondary", key: row.key, patch })}
          onRemove={() => dispatch({ type: "removeSecondary", key: row.key })}
        />
      ))}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={addLink}
          className="flex items-center gap-1.5 rounded-lg border border-dashed border-primary px-3 py-2 text-2xs font-semibold text-primary hover:bg-muted"
        >
          <Plus aria-hidden className="size-3.5" />
          {ITEM_TEXT.addCategoryLink}
        </button>
        <button
          type="button"
          onClick={addLink}
          className="flex items-center gap-1.5 rounded-lg bg-secondary px-3 py-2 text-2xs font-semibold text-foreground hover:bg-muted"
        >
          <GitBranchPlus aria-hidden className="size-3.5" />
          {ITEM_TEXT.mapCategory}
        </button>
      </div>
    </FormSection>
  );
}
