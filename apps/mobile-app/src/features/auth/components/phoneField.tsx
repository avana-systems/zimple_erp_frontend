import { useController } from 'react-hook-form';
import type { CreateAccountInput } from '@zimple/shared';
import { FormField } from '@/components/form/formField';
import { CREATE_ACCOUNT_FIELDS } from '@/lib/constants';
import { PhoneInput } from './phoneInput';

/** "Phone (Mobile)" field: calling code + number, connected to the Create Account form. */
export function PhoneField() {
  const code = useController<CreateAccountInput>({ name: 'callingCode' });
  const mobile = useController<CreateAccountInput>({ name: 'mobile' });
  const error = mobile.fieldState.error?.message;

  return (
    <FormField label={CREATE_ACCOUNT_FIELDS.mobile.label} required error={error}>
      <PhoneInput
        callingCode={String(code.field.value)}
        onCallingCodeChange={code.field.onChange}
        autoComplete="tel"
        placeholder={CREATE_ACCOUNT_FIELDS.mobile.placeholder}
        value={String(mobile.field.value ?? '')}
        onChangeText={mobile.field.onChange}
        onBlur={mobile.field.onBlur}
        invalid={!!error}
      />
    </FormField>
  );
}
