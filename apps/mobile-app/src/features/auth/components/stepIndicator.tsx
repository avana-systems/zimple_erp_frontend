import { StyleSheet, Text, View } from 'react-native';
import { COLORS, FONTS } from '@/lib/constants';

type StepIndicatorProps = { number: number; label: string; active: boolean };

/** One numbered step in the sign-up stepper. */
export function StepIndicator({ number, label, active }: StepIndicatorProps) {
  return (
    <View style={styles.row} accessibilityState={{ selected: active }}>
      <View style={[styles.circle, active ? styles.circleActive : styles.circleIdle]}>
        <Text style={[styles.number, active ? styles.numberActive : styles.textIdle]}>{number}</Text>
      </View>
      <Text style={[styles.label, active ? styles.labelActive : styles.textIdle]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  circle: { width: 20, height: 20, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  circleActive: { backgroundColor: COLORS.white },
  circleIdle: { backgroundColor: COLORS.whiteA20 },
  number: { fontSize: 11, lineHeight: 16 },
  numberActive: { fontFamily: FONTS.bold, color: COLORS.tealDark },
  label: { fontSize: 12, lineHeight: 16 },
  labelActive: { fontFamily: FONTS.bold, color: COLORS.white },
  textIdle: { fontFamily: FONTS.medium, color: COLORS.whiteA60 },
});
