/** What we know about a product when it is added: from a search result, a Fast Pick tile or a held bill. */
export type CartLineSource = {
  itemId: string;
  qty: number;
  /** Barcode shown in the cart, if known. */
  code?: string | null;
  /** Lot to show (and, when `pinLot` is set, to sell from). */
  lot?: { id: string; code: string; expiry: string | null; mrp: number | string | null; rate: number | string | null } | null;
  /** True when the lot itself was scanned, so the bill must sell from it. */
  pinLot?: boolean;
  /** Rate to keep, e.g. from a held bill. */
  rate?: string | null;
};
