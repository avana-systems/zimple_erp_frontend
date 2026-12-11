import type { CreateAccountValues } from "@zimple/shared";
import type { SignupRequest } from "@/services/authService";
import { toE164 } from "./toE164";

/** The Create Account form as the backend's POST /auth/signup body. */
export function toSignupRequest(values: CreateAccountValues): SignupRequest {
  return {
    name: values.name,
    username: values.username,
    email: values.email,
    country: values.country,
    mobile: toE164(values.callingCode, values.mobile),
    is_whatsapp_same: values.whatsappSameAsMobile,
    whatsapp_number: values.whatsappSameAsMobile || !values.whatsapp ? undefined : toE164(values.callingCode, values.whatsapp),
    password: values.password,
    accept_terms: values.acceptTerms,
  };
}
