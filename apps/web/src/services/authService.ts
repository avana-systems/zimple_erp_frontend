import { API_ENDPOINTS } from "./apiConstants";
import type { TokenPair } from "./apiTypes";
import { axiosInstance } from "./axiosInstance";
import { unwrap } from "./unwrap";
import type { Business } from "./businessService";
import { tokenStorage } from "./tokenStorage";

/** The owner as the backend returns it (secrets such as the password hash are never sent). */
export type Owner = {
  id: string;
  first_name: string;
  last_name: string | null;
  email: string | null;
  mobile: string | null;
  whatsapp: string | null;
  mfa_enabled: boolean;
  status: "pending_verification" | "active" | "suspended" | "disabled";
  country: string;
};

/** POST /auth/signup: the Owner Registration form. */
export type SignupRequest = {
  /** Full name; the backend splits it into first and last name. */
  name: string;
  username: string;
  email: string;
  country?: string;
  /** With country code, e.g. "+91 98765 43210". */
  mobile: string;
  is_whatsapp_same: boolean;
  /** Required when is_whatsapp_same is false. */
  whatsapp_number?: string;
  password: string;
  accept_terms: boolean;
};

export type SignupResponse = {
  owner_id: string;
  email: string | null;
  verification: { channel: "email"; expires_in_min: number };
};

export type LoginRequest = {
  /** Email or mobile number. */
  identifier: string;
  password: string;
  device_label?: string;
};

export type LoginSuccess = {
  mfa_required: false;
  owner: Owner;
  tokens: TokenPair;
  /** Businesses the owner can open. With exactly one, the tokens are already bound to it. */
  businesses: Business[];
  active_business_id: string | null;
};

export type MfaChallenge = { mfa_required: true; mfa_token: string; expires_in: number };

export type LoginResponse = LoginSuccess | MfaChallenge;

/** GET /me: the signed-in owner, their security summary and the business the session is in. */
export type MeResponse = {
  owner: Owner;
  security: {
    mfa_enabled: boolean;
    email_verified: boolean;
    mobile_verified: boolean;
    password_changed_at: string | null;
    last_login_at: string | null;
  };
  active_business: { business_id: string; business_master_code: number; business_name: string; status: string } | null;
};

export type UpdateOwnerRequest = Partial<{
  first_name: string;
  last_name: string;
  /** +E.164, e.g. +919845012345. */
  whatsapp: string;
  address1: string;
  address2: string;
  city: string;
  pin: string;
  district: string;
  state: string;
  country: string;
}>;

type MessageResponse = { message: string };

/** Keeps the tokens from any response that carries them. */
function keepTokens<T extends { tokens?: TokenPair; mfa_required?: boolean }>(result: T): T {
  if (result.tokens) tokenStorage.save(result.tokens);
  return result;
}

export const authService = {
  /** Creates an unverified owner and emails a one-time code. */
  signup: (body: SignupRequest) => unwrap<SignupResponse>(axiosInstance.post(API_ENDPOINTS.auth.signup, body)),

  /** Checks the emailed code, activates the account and logs in. */
  verifyEmail: async (body: { email: string; code: string; device_label?: string }) =>
    keepTokens(await unwrap<LoginSuccess>(axiosInstance.post(API_ENDPOINTS.auth.verifyEmail, body))),

  resendOtp: (body: { email: string; purpose: "email_verification" | "password_reset" }) =>
    unwrap<MessageResponse>(axiosInstance.post(API_ENDPOINTS.auth.resendOtp, body)),

  /** Logs in, or returns an MFA challenge when two-factor is on (then call loginMfa). */
  login: async (body: LoginRequest) => keepTokens(await unwrap<LoginResponse>(axiosInstance.post(API_ENDPOINTS.auth.login, body))),

  loginMfa: async (body: { mfa_token: string; code: string; device_label?: string }) =>
    keepTokens(await unwrap<LoginSuccess>(axiosInstance.post(API_ENDPOINTS.auth.loginMfa, body))),

  forgotPassword: (body: { identifier: string }) =>
    unwrap<MessageResponse>(axiosInstance.post(API_ENDPOINTS.auth.forgotPassword, body)),

  resetPassword: (body: { identifier: string; code: string; new_password: string }) =>
    unwrap<MessageResponse>(axiosInstance.post(API_ENDPOINTS.auth.resetPassword, body)),

  me: () => unwrap<MeResponse>(axiosInstance.get(API_ENDPOINTS.profile.me)),

  /** Updates the owner's own profile (name, WhatsApp, address). */
  updateProfile: (body: UpdateOwnerRequest) => unwrap<Owner>(axiosInstance.patch(API_ENDPOINTS.profile.me, body)),

  /** Signs out this device. Local tokens are cleared even if the server call fails. */
  logout: async () => {
    try {
      await axiosInstance.post(API_ENDPOINTS.auth.logout);
    } finally {
      tokenStorage.clear();
    }
  },
};
