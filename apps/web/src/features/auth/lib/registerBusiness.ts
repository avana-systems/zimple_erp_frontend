import type { SetupBusinessValues } from "@zimple/shared";
import { businessService } from "@/services/businessService";
import { toRegisterBusinessRequest } from "./toRegisterBusinessRequest";

/**
 * Saves the Business Registration form. The backend creates the business, its legal entity, the GST
 * registration, a primary office and the plan trial in one transaction, and returns tokens bound to the business.
 * If this owner already has a business (an earlier submit succeeded but the page did not move on), reopen it instead.
 */
export async function registerBusiness(values: SetupBusinessValues): Promise<void> {
  const [existing] = await businessService.mine();
  if (existing) {
    await businessService.switch(existing.id);
    return;
  }
  await businessService.register(toRegisterBusinessRequest(values));
}
