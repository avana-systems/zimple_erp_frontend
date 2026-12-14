import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { CreateAccountValues } from '../schemas/createAccountSchema';
import type { SetupBusinessInput, SetupBusinessValues } from '../schemas/setupBusinessSchema';

/** Step 1 details kept for step 2. The password is never stored in Redux. */
export type CreatedAccount = Omit<CreateAccountValues, 'password'>;

/** The part of sign-up progress an app may save between page loads. */
export type SavedSignup = {
  account: CreatedAccount | null;
  business: SetupBusinessValues | null;
  businessDraft: SetupBusinessInput | null;
};

type SignupState = SavedSignup & {
  /** True once the app has loaded any saved progress, so pages know the state is final. */
  restored: boolean;
};

const initialState: SignupState = { account: null, business: null, businessDraft: null, restored: false };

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
    /** The account turned out to have no business (e.g. the database was reset): register one again. */
    businessCleared(state) {
      state.business = null;
    },
    businessDraftSaved(state, action: PayloadAction<SetupBusinessInput>) {
      state.businessDraft = action.payload;
    },
    /** Loads progress saved earlier (or nothing), then marks the state as final. */
    signupRestored(state, action: PayloadAction<SavedSignup | null>) {
      if (action.payload) Object.assign(state, action.payload);
      state.restored = true;
    },
    signupReset() {
      return { ...initialState, restored: true };
    },
  },
});

export const { accountCreated, businessCleared, businessDraftSaved, businessSaved, signupReset, signupRestored } = signupSlice.actions;
