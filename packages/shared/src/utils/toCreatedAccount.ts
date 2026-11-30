import type { CreateAccountValues } from '../schemas/createAccountSchema';
import type { CreatedAccount } from '../store/signupSlice';

/** Drops the password from validated sign-up data before it goes into Redux. */
export function toCreatedAccount({ password: _password, ...details }: CreateAccountValues): CreatedAccount {
  return details;
}
