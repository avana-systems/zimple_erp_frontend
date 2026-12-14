"use client";

import { createContext, type Dispatch } from "react";
import type { CustomerDetail } from "@/services/customerService";
import type { CustomerEditorAction, CustomerEditorState } from "./customerEditorTypes";

export type CustomerEditor = {
  state: CustomerEditorState;
  dispatch: Dispatch<CustomerEditorAction>;
  /** The saved customer being edited; null on a New Customer form. */
  customer: CustomerDetail | null;
  loading: boolean;
  dirty: boolean;
};

export const CustomerEditorContext = createContext<CustomerEditor | null>(null);
