import { z } from 'zod';
import { NAME_MIN_LENGTH, PASSWORD_MIN_LENGTH, USERNAME_MIN_LENGTH, USERNAME_REGEX } from '../constants/validation';
import { mobileSchema } from './mobileSchema';

/** Step 1 of sign-up: the master administrator account. */
export const createAccountSchema = z
  .object({
    name: z.string().trim().min(NAME_MIN_LENGTH, 'Enter your full name'),
    username: z
      .string()
      .trim()
      .min(USERNAME_MIN_LENGTH, `At least ${USERNAME_MIN_LENGTH} characters`)
      .regex(USERNAME_REGEX, 'Letters, numbers, dots and underscores only'),
    email: z.email('Enter a valid email'),
    country: z.string().min(1),
    callingCode: z.string().min(1),
    mobile: mobileSchema,
    whatsappSameAsMobile: z.boolean(),
    whatsapp: z.string().optional(),
    password: z
      .string()
      .min(PASSWORD_MIN_LENGTH, `Password must be at least ${PASSWORD_MIN_LENGTH} characters`),
    acceptTerms: z.boolean().refine((v) => v, 'Please accept the terms to continue'),
  })
  .superRefine((data, ctx) => {
    if (!data.whatsappSameAsMobile && !mobileSchema.safeParse(data.whatsapp ?? '').success) {
      ctx.addIssue({ code: 'custom', path: ['whatsapp'], message: 'Enter a valid WhatsApp number' });
    }
  });

export type CreateAccountInput = z.input<typeof createAccountSchema>;
export type CreateAccountValues = z.output<typeof createAccountSchema>;
