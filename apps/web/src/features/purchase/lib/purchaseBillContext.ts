"use client";

import { createContext, type Dispatch } from "react";
import type { PurchaseBillAction, PurchaseBillState } from "./purchaseTypes";

export type PurchaseBillContextValue = { bill: PurchaseBillState; dispatch: Dispatch<PurchaseBillAction> };

export const PurchaseBillContext = createContext<PurchaseBillContextValue | null>(null);
