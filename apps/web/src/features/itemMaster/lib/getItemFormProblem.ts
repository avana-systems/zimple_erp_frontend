import { ITEM_TEXT } from "@zimple/shared";
import type { ItemTax } from "@/services/inventoryService";
import type { ItemForm } from "./itemFormTypes";

/**
 * Why the item can't be saved yet (the starred fields, exempt slab, bundle parts), or null.
 * Item Group is only asked for when the chosen category has groups to pick from.
 */
export function getItemFormProblem(form: ItemForm, taxes: ItemTax[], categoryHasGroups: boolean): string | null {
  if (!form.item_name.trim()) return `${ITEM_TEXT.itemName} *`;
  if (!form.item_print_name.trim()) return `${ITEM_TEXT.printName} *`;
  if (!form.item_hsn.trim()) return `${ITEM_TEXT.hsnCode} *`;
  if (!form.item_tax_master_id) return `${ITEM_TEXT.gstSlab} *`;
  if (!form.item_unit_id) return `${ITEM_TEXT.primaryUnit} *`;
  if (!form.item_category_id) return `${ITEM_TEXT.itemCategory} *`;
  if (categoryHasGroups && !form.item_group_id) return `${ITEM_TEXT.itemGroup} *`;
  const slab = taxes.find((tax) => tax.id === form.item_tax_master_id);
  if (form.tax_exempt && slab && Number.parseFloat(slab.item_tax_rate) !== 0) return ITEM_TEXT.exemptNeedsZero;
  if (form.tracking === "hybrid" && form.bundle.length === 0) return ITEM_TEXT.bundleComponents;
  return null;
}
