import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { useController, type FieldValues, type Path } from 'react-hook-form';
import { Checkbox } from './checkbox';
import { FieldError } from './fieldError';

type FormCheckboxProps<T extends FieldValues> = { name: Path<T>; children: ReactNode };

/** Checkbox with its label (any content) and error, connected to the surrounding form by `name`. */
export function FormCheckbox<T extends FieldValues>({ name, children }: FormCheckboxProps<T>) {
  const { field, fieldState } = useController<T>({ name });

  return (
    <View style={styles.wrap}>
      <Checkbox checked={!!field.value} onChange={field.onChange} invalid={!!fieldState.error}>
        {children}
      </Checkbox>
      {fieldState.error?.message && (
        <View style={styles.error}>
          <FieldError message={fieldState.error.message} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 4 },
  error: { paddingLeft: 26 },
});
