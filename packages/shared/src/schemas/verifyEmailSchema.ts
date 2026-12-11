import { z } from 'zod';
import { OTP_REGEX } from '../constants/validation';

/** The 6-digit code emailed after sign-up. */
export const verifyEmailSchema = z.object({
  code: z
    .string()
    .transform((v) => v.replace(/\s+/g, ''))
    .pipe(z.string().regex(OTP_REGEX, 'Enter the 6-digit code')),
});

export type VerifyEmailInput = z.input<typeof verifyEmailSchema>;
export type VerifyEmailValues = z.output<typeof verifyEmailSchema>;
