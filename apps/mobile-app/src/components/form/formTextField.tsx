import type { TextInputProps } from 'react-native';
import { useController, type FieldValues, type Path } from 'react-hook-form';
import { FormField } from './formField';
import { TextInput } from './textInput';

type FormTextFieldProps<T extends FieldValues> = Omit<TextInputProps, 'value' | 'onChangeText' | 'onBlur'> & {
  name: Path<T>;
  label: string;
  required?: boolean;
  hint?: string;
};

/** Label + text input + error, connected to the surrounding form by `name`. */
export function FormTextField<T extends FieldValues>({ name, label, required, hint, ...inputProps }: FormTextFieldProps<T>) {
  const { field, fieldState } = useController<T>({ name });

  return (
    <FormField label={label} required={required} hint={hint} error={fieldState.error?.message}>
      <TextInput
        value={field.value}
        onChangeText={field.onChange}
        onBlur={field.onBlur}
        invalid={!!fieldState.error}
        {...inputProps}
      />
    </FormField>
  );
}
