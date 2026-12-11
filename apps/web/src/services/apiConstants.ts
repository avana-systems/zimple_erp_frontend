/**
 * Every API address the web app calls, in one place.
 * Paths are relative to API_BASE_URL; services pass them to axiosInstance.
 */

/** The NestJS backend, including its global prefix (e.g. http://localhost:4000/api/v1). */
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000/api/v1";

/** Give up on a request after this long, so a stuck server doesn't hang the screen. */
export const API_TIMEOUT_MS = 20_000;

export const API_ENDPOINTS = {
  auth: {
    signup: "/auth/signup",
    verifyEmail: "/auth/verify-email",
    resendOtp: "/auth/resend-otp",
    login: "/auth/login",
    loginMfa: "/auth/login/2fa",
    forgotPassword: "/auth/forgot-password",
    resetPassword: "/auth/reset-password",
    refresh: "/auth/refresh",
    logout: "/auth/logout",
    logoutAll: "/auth/logout-all",
  },
  profile: {
    me: "/me",
    changePassword: "/me/change-password",
    sessions: "/me/sessions",
    session: (id: string) => `/me/sessions/${id}`,
  },
  business: {
    register: "/business-masters",
    mine: "/business-masters/mine",
    switch: "/business-masters/switch",
    current: "/business-masters/current",
    setupStatus: "/business-masters/current/setup-status",
    completeSetup: "/business-masters/current/complete-setup",
    subscription: "/business-subscription",
  },
  legalEntity: {
    list: "/legal-entity-masters",
    byId: (id: string) => `/legal-entity-masters/${id}`,
    gstRegistrations: (legalEntityId: string) => `/legal-entity-masters/${legalEntityId}/gst-registrations`,
    gstRegistration: (id: string) => `/gst-registrations/${id}`,
  },
  location: {
    list: "/location-masters",
    byId: (id: string) => `/location-masters/${id}`,
    types: "/location-types",
  },
} as const;

/** Requests that must never trigger a token refresh (they are how you get tokens in the first place). */
export const AUTH_FREE_ENDPOINTS: readonly string[] = [
  API_ENDPOINTS.auth.signup,
  API_ENDPOINTS.auth.verifyEmail,
  API_ENDPOINTS.auth.resendOtp,
  API_ENDPOINTS.auth.login,
  API_ENDPOINTS.auth.loginMfa,
  API_ENDPOINTS.auth.forgotPassword,
  API_ENDPOINTS.auth.resetPassword,
  API_ENDPOINTS.auth.refresh,
];

/** Route handlers inside this Next.js app (same origin, not the backend). */
export const NEXT_API_ENDPOINTS = {
  pincode: (pincode: string) => `/api/pincode/${pincode}`,
} as const;
