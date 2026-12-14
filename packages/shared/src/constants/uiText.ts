/** Text on the sign-up screens that doesn't belong to a single form field. */
export const SIGNUP_TEXT = {
  dismiss: 'Dismiss and return',
  needAssistance: 'Need Assistance?',
  steps: 'Sign-up steps',
  callingCode: 'Country calling code',
  changePlan: 'Change Plan',
  freeTrialSuffix: '-Day Free Trial',
  haveAccount: 'Already have an account?',
  signIn: 'Sign in',
  termsIntro: 'I agree to the',
  termsOfService: 'Terms of Service',
  privacyPolicy: 'Privacy Policy',
  termsConsent: 'and consent to receiving vital business alerts via SMS/WhatsApp.',
  codeSentTo: 'Enter the 6-digit code we sent to',
  codeExpiresIn: 'The code expires in',
  minutes: 'minutes.',
  codeLabel: 'Verification code',
  resendCode: 'Resend code',
  codeResent: 'A new code is on its way.',
  changeEmail: 'Use a different email',
  creatingAccount: 'Creating account…',
  verifying: 'Verifying…',
} as const;

/** Text on the Business Setup screen that doesn't belong to a single form field. */
export const SETUP_BUSINESS_TEXT = {
  autoFetch: 'Auto-fetch from GST Portal',
  verified: 'Verified',
  autoFilled: 'Auto-filled',
  lookingUp: 'Looking up…',
  eInvoicingIntro: 'Enable',
  eInvoicingHighlight: 'Automated E-Invoicing & E-Way Bill Generation',
  eInvoicingOutro: 'via Govt NIC direct API connector for this GSTIN.',
  noteLabel: 'Note:',
  note: 'One location as Primary Office will be created by default upon registration of this business.',
  backToOwnerRegistration: 'Back to Owner Registration',
  saveDraft: 'Save as Draft',
  draftSaved: 'Draft saved',
  registering: 'Registering business…',
} as const;

/** Text used inside the reusable form components. */
export const FORM_TEXT = {
  showPassword: 'Show password',
  hidePassword: 'Hide password',
} as const;

/** Top bar of the signed-in app. */
export const HEADER_TEXT = {
  gstin: 'GSTIN',
  gstinNotRegistered: 'Not registered',
  state: 'State',
  businessUnavailable: 'Business unavailable',
  userUnavailable: 'Signed in',
  financialYear: (fyLabel: string, quarterLabel: string) => `FY ${fyLabel} (${quarterLabel})`,
  gstnSynced: 'GSTN Active / E-Invoice Sync OK',
  gstnNotConnected: 'GSTN: Not Connected',
  notifications: 'Notifications',
} as const;

export const FOOTER_TEXT = {
  synced: (time: string) => `E-Way Bill & E-Invoice Synced (${time})`,
  notConnected: 'NIC Portal: Not Connected',
} as const;
