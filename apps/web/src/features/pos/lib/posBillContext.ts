"use client";

import { createContext, type Dispatch } from "react";
import type { PosBillAction, PosBillState } from "./posTypes";

export type PosBillContextValue = { bill: PosBillState; dispatch: Dispatch<PosBillAction> };

export const PosBillContext = createContext<PosBillContextValue | null>(null);
