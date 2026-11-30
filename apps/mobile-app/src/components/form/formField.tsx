import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS, FONTS } from '@/lib/constants';
import { FieldError } from './fieldError';

type FormFieldProps = {
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: ReactNode;
};

/** Label, optional hint, the input itself and its error message. */
export function FormField({ label, required, hint, error, children }: FormFieldProps) {
  return (
    <View style={styles.field}>
      <View style={styles.labelRow}>
        <Text style={styles.label}>
          {required && <Text style={styles.required}>* </Text>}
          {label}
        </Text>
        {hint && <Text style={styles.hint}>{hint}</Text>}
      </View>
      {children}
      {error && <FieldError message={error} />}
    </View>
  );
}

const styles = StyleSheet.create({
  field: { gap: 4, width: '100%' },
  labelRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  label: { fontFamily: FONTS.semibold, fontSize: 12, lineHeight: 16, letterSpacing: 0.3, color: COLORS.label },
  required: { fontFamily: FONTS.regular, color: COLORS.placeholder },
  hint: { fontFamily: FONTS.regular, fontSize: 11, letterSpacing: 0.3, color: COLORS.placeholder },
});
