import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { CreateAccountValues } from '../schemas/createAccountSchema';

/** Step 1 details kept for step 2. The password is never stored in Redux. */
export type CreatedAccount = Omit<CreateAccountValues, 'password'>;

type SignupState = { account: CreatedAccount | null };

const initialState: SignupState = { account: null };

export const signupSlice = createSlice({
  name: 'signup',
  initialState,
  reducers: {
    accountCreated(state, action: PayloadAction<CreatedAccount>) {
      state.account = action.payload;
    },
    signupReset() {
      return initialState;
    },
  },
});

export const { accountCreated, signupReset } = signupSlice.actions;
