import type { CustomerDetail } from "@/services/customerService";
import type { CustomerForm, CustomerFormPatch } from "./customerFormTypes";

/** The customer being edited (null = New Customer), the form and its saved copy. */
export type CustomerEditorState = {
  selectedId: string | null;
  /** `${id}:${updated_at}` the form was loaded from; a refetch of the same state is ignored. */
  loadedKey: string | null;
  form: CustomerForm;
  saved: CustomerForm;
};

export type CustomerEditorAction =
  | { type: "select"; id: string }
  | { type: "newCustomer"; locationId: string }
  | { type: "loaded"; customer: CustomerDetail }
  | { type: "patch"; patch: CustomerFormPatch }
  | { type: "reset" };
