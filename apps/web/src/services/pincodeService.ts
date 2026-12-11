import type { PincodeLookup } from "@/lib/server/lookupPincode";
import { NEXT_API_ENDPOINTS } from "./apiConstants";
import { nextApiInstance } from "./nextApiInstance";

export const pincodeService = {
  /** City and state code for a pincode, or null when it isn't found or the lookup fails. */
  async lookup(pincode: string, signal?: AbortSignal): Promise<PincodeLookup | null> {
    try {
      const { data } = await nextApiInstance.get<PincodeLookup>(NEXT_API_ENDPOINTS.pincode(pincode), { signal });
      return data;
    } catch {
      return null;
    }
  },
};
