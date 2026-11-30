import type { TextInputProps } from 'react-native';
import { useController, type FieldValues, type Path } from 'react-hook-form';
import { getPasswordStrength } from '@zimple/shared';
import { FormField } from './formField';
import { PasswordInput } from './passwordInput';
import { PasswordStrengthBar } from './passwordStrengthBar';

type FormPasswordFieldProps<T extends FieldValues> = Omit<
  TextInputProps,
  'value' | 'onChangeText' | 'onBlur' | 'secureTextEntry'
> & {
  name: Path<T>;
  label: string;
  required?: boolean;
  hint?: string;
  /** Pass the minimum length to show the strength bar (sign-up); leave out for login forms. */
  strengthMinLength?: number;
};

/** Label + password input with show/hide + optional strength bar + error. */
export function FormPasswordField<T extends FieldValues>({
  name,
  label,
  required,
  hint,
  strengthMinLength,
  ...inputProps
}: FormPasswordFieldProps<T>) {
  const { field, fieldState } = useController<T>({ name });

  return (
    <FormField label={label} required={required} hint={hint} error={fieldState.error?.message}>
      <PasswordInput
        value={field.value}
        onChangeText={field.onChange}
        onBlur={field.onBlur}
        invalid={!!fieldState.error}
        {...inputProps}
      />
      {strengthMinLength !== undefined && (
        <PasswordStrengthBar score={getPasswordStrength(field.value ?? '', strengthMinLength)} />
      )}
    </FormField>
  );
}
