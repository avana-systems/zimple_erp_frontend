import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { CreateAccountValues } from '../schemas/createAccountSchema';
import type { SetupBusinessInput, SetupBusinessValues } from '../schemas/setupBusinessSchema';

/** Step 1 details kept for step 2. The password is never stored in Redux. */
export type CreatedAccount = Omit<CreateAccountValues, 'password'>;

/** Who signed in through the Sign In page, and the business their session opened (null = none registered yet). */
export type SignedInSession = { ownerId: string; email: string | null; businessId: string | null };

/** The part of sign-up progress an app may save between page loads. */
export type SavedSignup = {
  account: CreatedAccount | null;
  business: SetupBusinessValues | null;
  businessDraft: SetupBusinessInput | null;
  session: SignedInSession | null;
};

type SignupState = SavedSignup & {
  /** True once the app has loaded any saved progress, so pages know the state is final. */
  restored: boolean;
};

const initialState: SignupState = { account: null, business: null, businessDraft: null, session: null, restored: false };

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
      if (state.session) state.session.businessId = null;
    },
    /** Signed in on the Sign In page; earlier sign-up progress from this tab no longer applies. */
    signedIn(_state, action: PayloadAction<SignedInSession>) {
      return { ...initialState, session: action.payload, restored: true };
    },
    businessDraftSaved(state, action: PayloadAction<SetupBusinessInput>) {
      state.businessDraft = action.payload;
    },
    /** Loads progress saved earlier (or nothing), then marks the state as final. */
    signupRestored(state, action: PayloadAction<SavedSignup | null>) {
      if (action.payload) {
        Object.assign(state, action.payload);
        // Progress saved before Sign In existed has no session.
        state.session = action.payload.session ?? null;
      }
      state.restored = true;
    },
    signupReset() {
      return { ...initialState, restored: true };
    },
  },
});

export const { accountCreated, businessCleared, businessDraftSaved, businessSaved, signedIn, signupReset, signupRestored } = signupSlice.actions;
