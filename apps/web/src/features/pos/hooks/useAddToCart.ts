"use client";

import { useCallback, useState } from "react";
import { toApiError } from "@/services/toApiError";
import type { CartLineSource } from "../lib/cartLineSource";
import { useCartLineBuilder } from "./useCartLineBuilder";
import { usePosBill } from "./usePosBill";

/** Adds a product to the cart; `error` holds the last failure (e.g. the item could not be loaded). */
export function useAddToCart() {
  const { dispatch } = usePosBill();
  const buildLine = useCartLineBuilder();
  const [error, setError] = useState<string | null>(null);

  const add = useCallback(
    async (source: CartLineSource) => {
      try {
        dispatch({ type: "add", line: await buildLine(source) });
        setError(null);
      } catch (e) {
        setError(toApiError(e).message);
      }
    },
    [buildLine, dispatch],
  );

  return { add, error };
}
