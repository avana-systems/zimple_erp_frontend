import { toPaise } from "@zimple/shared";
import type { Item, ItemHsn, ItemTax, ItemUnit } from "@/services/inventoryService";
import type { CartLineSource } from "./cartLineSource";
import type { CartLine } from "./posTypes";

type ReferenceData = { taxes: ItemTax[]; hsns: ItemHsn[]; units: ItemUnit[] };

/** Builds a cart line from the item, its GST slab, HSN and unit, and the lot it came with. */
export function toCartLine(item: Item, source: CartLineSource, { taxes, hsns, units }: ReferenceData): CartLine {
  const tax = taxes.find((t) => t.id === item.item_tax_master_id);
  const unit = units.find((u) => u.id === item.item_unit_id);
  const lot = source.lot ?? null;
  const pinned = !!(source.pinLot && lot);
  const primaryBarcode = item.barcodes?.find((b) => b.is_primary)?.item_barcode ?? item.barcodes?.[0]?.item_barcode;
  const mrp = lot?.mrp ?? item.item_default_mrp;

  return {
    key: pinned ? `${item.id}:${lot!.id}` : item.id,
    itemId: item.id,
    name: item.item_name,
    description: item.item_print_name,
    code: source.code ?? primaryBarcode ?? item.item_master_product_code,
    hsn: hsns.find((h) => h.id === item.item_hsn_id)?.item_hsn ?? null,
    lotId: pinned ? lot!.id : null,
    lotCode: lot?.code ?? null,
    expiry: lot?.expiry ?? null,
    qty: source.qty,
    unit: unit?.item_unit_name ?? "",
    unitDecimals: unit?.item_unit_decimals ?? 0,
    mrpPaise: mrp === null || mrp === undefined ? null : toPaise(mrp),
    ratePaise: toPaise(source.rate ?? lot?.rate ?? item.item_default_sales_rate),
    gstRate: Number.parseFloat(tax?.item_tax_rate ?? "0"),
    cessRate: Number.parseFloat(tax?.item_cess_rate ?? "0"),
  };
}
