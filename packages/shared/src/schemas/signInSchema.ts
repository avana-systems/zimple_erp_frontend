import { z } from 'zod';

/** Sign In: email, mobile number or username, and the password. */
export const signInSchema = z.object({
  identifier: z.string().trim().min(1, 'Enter your email, mobile number or username'),
  password: z.string().min(1, 'Enter your password'),
});

export type SignInInput = z.input<typeof signInSchema>;
export type SignInValues = z.output<typeof signInSchema>;
