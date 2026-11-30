import { StyleSheet, Text, View } from 'react-native';
import { FormProvider, useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  PASSWORD_MIN_LENGTH,
  accountCreated,
  createAccountSchema,
  selectCreatedAccount,
  toCreatedAccount,
  type CreateAccountValues,
  type CreateAccountInput,
} from '@zimple/shared';
import { FormCheckbox } from '@/components/form/formCheckbox';
import { FormPasswordField } from '@/components/form/formPasswordField';
import { FormSelectField } from '@/components/form/formSelectField';
import { FormTextField } from '@/components/form/formTextField';
import { GradientButton } from '@/components/form/gradientButton';
import {
  COLORS,
  COUNTRIES,
  FONTS,
  CREATE_ACCOUNT_DEFAULTS,
  CREATE_ACCOUNT_FIELDS,
  CREATE_ACCOUNT_SUBMIT_LABEL,
  CREATE_ACCOUNT_SUBTITLE,
  SIGNUP_STEPS,
} from '@/lib/constants';
import { useAppDispatch } from '@/store/useAppDispatch';
import { useAppSelector } from '@/store/useAppSelector';
import { AuthCard } from './authCard';
import { PhoneField } from './phoneField';
import { AccountCreatedMessage } from './accountCreatedMessage';
import { SignInPrompt } from './signInPrompt';
import { TermsCheckbox } from './termsCheckbox';

type Values = CreateAccountInput;

export function CreateAccountForm() {
  const dispatch = useAppDispatch();
  const createdAccount = useAppSelector(selectCreatedAccount);
  const form = useForm<Values, unknown, CreateAccountValues>({
    resolver: zodResolver(createAccountSchema),
    defaultValues: CREATE_ACCOUNT_DEFAULTS,
  });
  const whatsappSame = useWatch({ control: form.control, name: 'whatsappSameAsMobile' });

  // No backend yet: save the details (without the password) in Redux for step 2.
  const onSubmit = (data: CreateAccountValues) => dispatch(accountCreated(toCreatedAccount(data)));

  return (
    <AuthCard title={SIGNUP_STEPS[0]} subtitle={CREATE_ACCOUNT_SUBTITLE}>
      {createdAccount ? (
        <AccountCreatedMessage name={createdAccount.name} />
      ) : (
        <FormProvider {...form}>
          <View style={styles.form}>
            <FormTextField<Values> name="name" label={CREATE_ACCOUNT_FIELDS.name.label} required autoComplete="name" placeholder={CREATE_ACCOUNT_FIELDS.name.placeholder} />
            <FormTextField<Values>
              name="username"
              label={CREATE_ACCOUNT_FIELDS.username.label}
              required
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="username"
              placeholder={CREATE_ACCOUNT_FIELDS.username.placeholder}
            />
            <FormTextField<Values>
              name="email"
              label={CREATE_ACCOUNT_FIELDS.email.label}
              required
              autoCapitalize="none"
              autoComplete="email"
              keyboardType="email-address"
              placeholder={CREATE_ACCOUNT_FIELDS.email.placeholder}
            />
            <FormSelectField<Values> name="country" label={CREATE_ACCOUNT_FIELDS.country.label} options={COUNTRIES} />
            <PhoneField />
            <FormCheckbox<Values> name="whatsappSameAsMobile">
              <Text style={styles.checkboxLabel}>{CREATE_ACCOUNT_FIELDS.whatsappSameAsMobile.label}</Text>
            </FormCheckbox>
            {!whatsappSame && (
              <FormTextField<Values>
                name="whatsapp"
                label={CREATE_ACCOUNT_FIELDS.whatsapp.label}
                required
                keyboardType="phone-pad"
                placeholder={CREATE_ACCOUNT_FIELDS.whatsapp.placeholder}
              />
            )}
            <FormPasswordField<Values>
              name="password"
              label={CREATE_ACCOUNT_FIELDS.password.label}
              required
              hint={CREATE_ACCOUNT_FIELDS.password.hint}
              autoComplete="new-password"
              textContentType="newPassword"
              placeholder={CREATE_ACCOUNT_FIELDS.password.placeholder}
              strengthMinLength={PASSWORD_MIN_LENGTH}
            />
            <TermsCheckbox />
            <GradientButton
              label={CREATE_ACCOUNT_SUBMIT_LABEL}
              onPress={form.handleSubmit(onSubmit)}
              disabled={form.formState.isSubmitting}
            />
            <SignInPrompt />
          </View>
        </FormProvider>
      )}
    </AuthCard>
  );
}

const styles = StyleSheet.create({
  form: { gap: 20 },
  checkboxLabel: { fontFamily: FONTS.medium, fontSize: 12, lineHeight: 18, color: COLORS.label },
});
