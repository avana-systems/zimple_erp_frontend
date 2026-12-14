"use client";

import { useEffect } from "react";
import { POS_DEFAULT_COUNTER_NAME, POS_OPENING_FLOAT } from "@zimple/shared";
import { useCreateCounter } from "./useCreateCounter";
import { useOpenShift } from "./useOpenShift";
import { usePosCounter } from "./usePosCounter";
import { usePosLocations } from "./usePosLocations";
import { useSalesSettings } from "./useSalesSettings";
import { useSyncStatus } from "./useSyncStatus";

/**
 * The backend bills only from a counter, with an open shift when the sales settings ask for one. A new
 * business has neither, so this adds a counter at the first location and opens its shift, out of sight.
 */
export function usePosAutoSetup() {
  const counter = usePosCounter();
  const locations = usePosLocations();
  const settings = useSalesSettings();
  const sync = useSyncStatus();
  const createCounter = useCreateCounter();
  const openShift = useOpenShift();
  const firstLocationId = locations.data?.[0]?.id;
  const needsShift = !!settings.data?.require_open_shift && sync.isSuccess && !sync.data.open_shift;

  useEffect(() => {
    if (counter.isSuccess && !counter.data && firstLocationId && createCounter.isIdle) {
      createCounter.mutate({ counter_name: POS_DEFAULT_COUNTER_NAME, location_master_id: firstLocationId });
    }
  }, [counter.isSuccess, counter.data, firstLocationId, createCounter]);

  useEffect(() => {
    if (counter.data && needsShift && openShift.isIdle) openShift.mutate(POS_OPENING_FLOAT);
  }, [counter.data, needsShift, openShift]);

  return {
    ready: !!counter.data && settings.isSuccess && sync.isSuccess && !needsShift,
    noLocation: counter.isSuccess && !counter.data && locations.isSuccess && !firstLocationId,
    error: counter.error ?? locations.error ?? settings.error ?? sync.error ?? createCounter.error ?? openShift.error,
  };
}
