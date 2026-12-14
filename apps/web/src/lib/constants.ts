/** Web-only constants. Constants the mobile app also uses live in `@zimple/shared`. */

export const ROUTES = {
  home: "/",
  createAccount: "/createAccount",
  signIn: "/signIn",
  setupBusiness: "/setupBusiness",
  dashboard: "/dashboard",
  pos: "/sales/pos",
  purchaseInvoice: "/purchase/invoice",
  itemMaster: "/inventory/items",
  customerMaster: "/customers",
} as const;

/** Product edition shown next to the brand. */
export const APP_EDITION = "Enterprise Edition v4.2";

/** Module tabs in the app header, in order. */
export const NAV_ITEMS = [
  "Dashboard",
  "Sales",
  "Purchase Management",
  "Inventory Management",
  "Accounting",
  "Customer Management",
  "Reports",
  "Settings",
] as const;

/** Layered radial gradients from the Figma frame (teal top-left fading to deep blue). */
export const AUTH_BACKGROUND = [
  "radial-gradient(ellipse 832px 645px at 85% 15%, rgba(10,240,185,0.45) 0%, rgba(10,240,185,0) 65%)",
  "radial-gradient(circle 500px at 10% 85%, rgba(0,122,255,0.4) 0%, rgba(0,122,255,0) 70%)",
  "radial-gradient(ellipse 512px 469px at 75% 80%, rgba(0,212,180,0.25) 0%, rgba(0,212,180,0) 60%)",
  "radial-gradient(circle 1516px at 15% 10%, #00e5c9 0%, #00b4d8 28%, #008de2 45%, #0066eb 62%, #004ec9 81%, #0036a7 100%)",
].join(", ");

/** Business Registration frame: one radial gradient, teal at the top-left fading to deep ocean blue. */
export const BUSINESS_SETUP_BACKGROUND =
  "radial-gradient(circle 1550px at 10% 20%, #17c4b8 0%, #0891b2 35%, #0284c7 65%, #0369a1 90%, #075985 100%)";

// Shared with the mobile app; re-exported so web code imports everything from "@/lib/constants".
export {
  APP_DESCRIPTION,
  APP_NAME,
  APP_TAGLINE,
  BRAND_MARK,
  BUSINESS_CONSTITUTIONS,
  BUSINESS_INDUSTRIES,
  CALLING_CODES,
  COPYRIGHT_NOTICE,
  COUNTRIES,
  CREATE_ACCOUNT_DEFAULTS,
  CREATE_ACCOUNT_FIELDS,
  CREATE_ACCOUNT_SUBMIT_LABEL,
  CREATE_ACCOUNT_SUBTITLE,
  FOOTER_TEXT,
  FORM_TEXT,
  HEADER_TEXT,
  INDIAN_STATES,
  PASSWORD_STRENGTH_COLORS,
  POS_COUNTER_OPTIONS,
  SELECTED_PLAN,
  SETUP_BUSINESS_DEFAULTS,
  SETUP_BUSINESS_FIELDS,
  SETUP_BUSINESS_SUBMIT_LABEL,
  SETUP_BUSINESS_SUBTITLE,
  SETUP_BUSINESS_TEXT,
  SETUP_BUSINESS_TITLE,
  SIGNUP_STEPS,
  SIGNUP_TEXT,
  SIGN_IN_TEXT,
  TRUST_BADGES,
  VERIFY_EMAIL_DEFAULTS,
  VERIFY_EMAIL_SUBMIT_LABEL,
  VERIFY_EMAIL_TITLE,
} from "@zimple/shared";
