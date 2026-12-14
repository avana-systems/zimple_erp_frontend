import type { CustomerEditorAction, CustomerEditorState } from "./customerEditorTypes";
import { emptyCustomerForm } from "./emptyCustomerForm";
import { toCustomerForm } from "./toCustomerForm";

const blank = emptyCustomerForm();

export const INITIAL_CUSTOMER_EDITOR: CustomerEditorState = { selectedId: null, loadedKey: null, form: blank, saved: blank };

export function customerEditorReducer(state: CustomerEditorState, action: CustomerEditorAction): CustomerEditorState {
  switch (action.type) {
    case "select":
      return { ...INITIAL_CUSTOMER_EDITOR, selectedId: action.id };
    case "newCustomer": {
      const form = { ...blank, customer_location_id: action.locationId };
      return { ...INITIAL_CUSTOMER_EDITOR, form, saved: form };
    }
    case "loaded": {
      const key = `${action.customer.id}:${action.customer.updated_at}`;
      if (key === state.loadedKey) return state;
      const loaded = toCustomerForm(action.customer);
      return { selectedId: action.customer.id, loadedKey: key, form: loaded, saved: loaded };
    }
    case "patch":
      return { ...state, form: { ...state.form, ...action.patch } };
    case "reset":
      return { ...state, form: state.saved };
  }
}
