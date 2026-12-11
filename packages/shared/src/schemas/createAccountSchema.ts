import { z } from 'zod';
import {
  NAME_MIN_LENGTH,
  PASSWORD_MAX_LENGTH,
  PASSWORD_MIN_LENGTH,
  USERNAME_MAX_LENGTH,
  USERNAME_MIN_LENGTH,
  USERNAME_REGEX,
} from '../constants/validation';
import { mobileSchema } from './mobileSchema';

/** Step 1 of sign-up: the master administrator account. */
export const createAccountSchema = z
  .object({
    name: z.string().trim().min(NAME_MIN_LENGTH, 'Enter your full name'),
    username: z
      .string()
      .trim()
      .toLowerCase()
      .min(USERNAME_MIN_LENGTH, `At least ${USERNAME_MIN_LENGTH} characters`)
      .max(USERNAME_MAX_LENGTH, `At most ${USERNAME_MAX_LENGTH} characters`)
      .regex(USERNAME_REGEX, 'Start with a letter; then letters, numbers, dots or underscores'),
    email: z.email('Enter a valid email'),
    country: z.string().min(1),
    callingCode: z.string().min(1),
    mobile: mobileSchema,
    whatsappSameAsMobile: z.boolean(),
    whatsapp: z.string().optional(),
    // Same policy as the backend: 8–72 characters with upper and lower case, a number and a symbol.
    password: z
      .string()
      .min(PASSWORD_MIN_LENGTH, `Password must be at least ${PASSWORD_MIN_LENGTH} characters`)
      .max(PASSWORD_MAX_LENGTH, `Password must be at most ${PASSWORD_MAX_LENGTH} characters`)
      .regex(/[A-Z]/, 'Add an uppercase letter')
      .regex(/[a-z]/, 'Add a lowercase letter')
      .regex(/\d/, 'Add a number')
      .regex(/[^A-Za-z0-9]/, 'Add a symbol'),
    acceptTerms: z.boolean().refine((v) => v, 'Please accept the terms to continue'),
  })
  .superRefine((data, ctx) => {
    if (!data.whatsappSameAsMobile && !mobileSchema.safeParse(data.whatsapp ?? '').success) {
      ctx.addIssue({ code: 'custom', path: ['whatsapp'], message: 'Enter a valid WhatsApp number' });
    }
  });

export type CreateAccountInput = z.input<typeof createAccountSchema>;
export type CreateAccountValues = z.output<typeof createAccountSchema>;
