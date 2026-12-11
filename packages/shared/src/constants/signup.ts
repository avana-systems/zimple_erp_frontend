import type { CreateAccountInput } from '../schemas/createAccountSchema';
import { PASSWORD_MIN_LENGTH } from './validation';

/** Plan shown in the summary box during sign-up. */
export const SELECTED_PLAN = {
  /** Backend plan_code sent when the business is registered (see the plan seeder). */
  code: 'growth',
  billingCycle: 'yearly',
  name: 'Pro Edition',
  pricePerYear: 15999,
  users: 5,
  highlight: 'GST Auto-Sync',
  trialDays: 14,
} as const;

export const SIGNUP_STEPS = ['Owner Registration', 'Business Details'] as const;
export const CREATE_ACCOUNT_SUBTITLE = 'Setup master administrator credentials for your ERP account';

export const COUNTRIES = [{ value: 'India', label: 'India' }] as const;
export const CALLING_CODES = [{ value: '+91', label: '🇮🇳 +91' }] as const;
const DEFAULT_COUNTRY = COUNTRIES[0].value;
const DEFAULT_CALLING_CODE = CALLING_CODES[0].value;

/** Bar colour for each password strength score (0–4). */
export const PASSWORD_STRENGTH_COLORS = ['#e2e8f0', '#ef4444', '#f59e0b', '#14b8a6', '#059669'] as const;

/** Label, placeholder and hint for each Create Account field. */
export const CREATE_ACCOUNT_FIELDS = {
  name: { label: 'Name', placeholder: 'e.g. Vikram Malhotra' },
  username: { label: 'Username', placeholder: 'vikram' },
  email: { label: 'Email', placeholder: 'vikram@company.com' },
  country: { label: 'Country / Region' },
  mobile: { label: 'Phone (Mobile)', placeholder: '98765 43210' },
  whatsappSameAsMobile: { label: 'WhatsApp number is same as mobile' },
  whatsapp: { label: 'WhatsApp Number', placeholder: '98765 43210' },
  password: {
    label: 'Password',
    placeholder: 'Create strong password',
    hint: `Min. ${PASSWORD_MIN_LENGTH} chars · A–Z, a–z, 0–9 & a symbol`,
  },
} as const;

export const CREATE_ACCOUNT_SUBMIT_LABEL = 'Create Account & Continue';

export const VERIFY_EMAIL_TITLE = 'Verify your email';
export const VERIFY_EMAIL_SUBMIT_LABEL = 'Verify & Continue';
export const VERIFY_EMAIL_DEFAULTS = { code: '' };

export const TRUST_BADGES = ['256-Bit SSL Encrypted', 'GST Compliant & ISO Certified'] as const;

/** Starting values for the Create Account form. */
export const CREATE_ACCOUNT_DEFAULTS = {
  name: '',
  username: '',
  email: '',
  country: DEFAULT_COUNTRY,
  callingCode: DEFAULT_CALLING_CODE,
  mobile: '',
  whatsappSameAsMobile: true,
  whatsapp: '',
  password: '',
  acceptTerms: false,
} satisfies CreateAccountInput;
