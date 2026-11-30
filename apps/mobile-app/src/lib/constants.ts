/** Mobile-only constants. Constants the web app also uses live in `@zimple/shared`. */

/** Colours from the Figma Create Account screen. */
export const COLORS = {
  white: '#ffffff',
  teal: '#0d9488',
  tealLight: '#14b8a6',
  tealDark: '#0f766e',
  tealSoft: '#f0fdfa',
  cyan: '#06b6d4',
  mint: '#a7f3d0',
  cyanPale: '#cffafe',
  cyanText: '#a5f3fc',
  cyanDot: '#67e8f9',
  helpText: '#ecfeff',
  trialBg: 'rgba(52,211,153,0.3)',
  trialBorder: 'rgba(110,231,183,0.3)',
  trialText: '#d1fae5',
  heading: '#1e293b',
  label: '#475569',
  muted: '#64748b',
  placeholder: '#94a3b8',
  inputBorder: '#6b7280',
  checkboxBorder: '#cbd5e1',
  selectBg: 'rgba(248,250,252,0.5)',
  codeText: '#334155',
  codeBorder: '#d1fae5',
  barTrack: '#f1f5f9',
  link: '#2563eb',
  error: '#dc2626',
  footerText: 'rgba(207,250,254,0.7)',
  backdrop: 'rgba(15,23,42,0.4)',
  whiteA10: 'rgba(255,255,255,0.1)',
  whiteA15: 'rgba(255,255,255,0.15)',
  whiteA20: 'rgba(255,255,255,0.2)',
  whiteA25: 'rgba(255,255,255,0.25)',
  whiteA30: 'rgba(255,255,255,0.3)',
  whiteA60: 'rgba(255,255,255,0.6)',
  whiteA80: 'rgba(255,255,255,0.8)',
  softShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
  cardShadow: '0 25px 50px -12px rgba(0,0,0,0.25)',
} as const;

/** Plus Jakarta Sans weights, loaded in the root layout. */
export const FONTS = {
  regular: 'PlusJakartaSans_400Regular',
  medium: 'PlusJakartaSans_500Medium',
  semibold: 'PlusJakartaSans_600SemiBold',
  bold: 'PlusJakartaSans_700Bold',
  extrabold: 'PlusJakartaSans_800ExtraBold',
} as const;

/** Teal-to-blue background (React Native has no radial gradient, so this is a diagonal one). */
export const AUTH_GRADIENT = {
  colors: ['#00e5c9', '#00b4d8', '#008de2', '#0066eb', '#004ec9', '#0036a7'],
  locations: [0, 0.28, 0.45, 0.62, 0.81, 1],
} as const;

/** Teal-cyan gradient of the main call-to-action button. */
export const CTA_GRADIENT = ['#2dd4bf', '#06b6d4', '#14b8a6'] as const;

export const ROUTES = {
  createAccount: '/createAccount',
} as const;

// Shared with the web app; re-exported so mobile code imports everything from "@/lib/constants".
export {
  APP_NAME,
  APP_TAGLINE,
  BRAND_MARK,
  CALLING_CODES,
  COPYRIGHT_NOTICE,
  COUNTRIES,
  CREATE_ACCOUNT_DEFAULTS,
  CREATE_ACCOUNT_FIELDS,
  CREATE_ACCOUNT_SUBMIT_LABEL,
  CREATE_ACCOUNT_SUBTITLE,
  FORM_TEXT,
  PASSWORD_STRENGTH_COLORS,
  SELECTED_PLAN,
  SIGNUP_STEPS,
  SIGNUP_TEXT,
  TRUST_BADGES,
} from '@zimple/shared';
