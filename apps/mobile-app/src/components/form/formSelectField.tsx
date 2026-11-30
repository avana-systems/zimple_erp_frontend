import { useController, type FieldValues, type Path } from 'react-hook-form';
import { FormField } from './formField';
import { SelectInput } from './selectInput';

type FormSelectFieldProps<T extends FieldValues> = {
  name: Path<T>;
  label: string;
  options: readonly { value: string; label: string }[];
  required?: boolean;
};

/** Label + option picker + error, connected to the surrounding form by `name`. */
export function FormSelectField<T extends FieldValues>({ name, label, options, required }: FormSelectFieldProps<T>) {
  const { field, fieldState } = useController<T>({ name });

  return (
    <FormField label={label} required={required} error={fieldState.error?.message}>
      <SelectInput accessibilityLabel={label} options={options} value={field.value} onChange={field.onChange} />
    </FormField>
  );
}
