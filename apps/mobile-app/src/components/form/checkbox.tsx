import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { COLORS } from '@/lib/constants';

type CheckboxProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  invalid?: boolean;
  children: ReactNode;
};

/** Teal checkbox with its label; the whole row is tappable. */
export function Checkbox({ checked, onChange, invalid, children }: CheckboxProps) {
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
      onPress={() => onChange(!checked)}
      style={styles.row}
    >
      <View style={[styles.box, checked && styles.checked, invalid && !checked && styles.invalid]}>
        {checked && <Ionicons name="checkmark" size={12} color={COLORS.white} />}
      </View>
      <View style={styles.label}>{children}</View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  box: {
    width: 16,
    height: 16,
    marginTop: 1,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: COLORS.checkboxBorder,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checked: { backgroundColor: COLORS.teal, borderColor: COLORS.teal },
  invalid: { borderColor: COLORS.error },
  label: { flex: 1 },
});
