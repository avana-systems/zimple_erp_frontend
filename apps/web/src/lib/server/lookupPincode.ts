import { cacheLife } from "next/cache";
import { getStateCodeByName } from "@zimple/shared";

/** City/district and GST state code for a pincode, as returned by GET /api/pincode/[pincode]. */
export type PincodeLookup = { city: string; stateCode: string | null };

type IndiaPostResponse = [{ Status: "Success" | "Error"; PostOffice: { District: string; State: string }[] | null }];

const INDIA_POST_URL = "https://api.postalpincode.in/pincode/";
const TIMEOUT_MS = 5000;

/** Looks the pincode up with India Post (server only). Pincodes rarely change, so results are cached for days. */
export async function lookupPincode(pincode: string): Promise<PincodeLookup | null> {
  "use cache";
  cacheLife("days");

  const response = await fetch(INDIA_POST_URL + pincode, { signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (!response.ok) throw new Error(`India Post returned ${response.status}`);

  const [result] = (await response.json()) as IndiaPostResponse;
  const office = result?.Status === "Success" ? result.PostOffice?.[0] : undefined;
  if (!office) return null;

  return { city: office.District, stateCode: getStateCodeByName(office.State) };
}
