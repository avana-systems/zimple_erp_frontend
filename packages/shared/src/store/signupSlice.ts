import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { CreateAccountValues } from '../schemas/createAccountSchema';
import type { SetupBusinessInput, SetupBusinessValues } from '../schemas/setupBusinessSchema';

/** Step 1 details kept for step 2. The password is never stored in Redux. */
export type CreatedAccount = Omit<CreateAccountValues, 'password'>;

type SignupState = {
  account: CreatedAccount | null;
  business: SetupBusinessValues | null;
  businessDraft: SetupBusinessInput | null;
};

const initialState: SignupState = { account: null, business: null, businessDraft: null };

export const signupSlice = createSlice({
  name: 'signup',
  initialState,
  reducers: {
    accountCreated(state, action: PayloadAction<CreatedAccount>) {
      state.account = action.payload;
    },
    businessSaved(state, action: PayloadAction<SetupBusinessValues>) {
      state.business = action.payload;
      state.businessDraft = null;
    },
    businessDraftSaved(state, action: PayloadAction<SetupBusinessInput>) {
      state.businessDraft = action.payload;
    },
    signupReset() {
      return initialState;
    },
  },
});

export const { accountCreated, businessDraftSaved, businessSaved, signupReset } = signupSlice.actions;
