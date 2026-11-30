import { StyleSheet, View } from 'react-native';
import { COLORS, PASSWORD_STRENGTH_COLORS } from '@/lib/constants';

/** Thin bar under the password field; `score` is 0–4. */
export function PasswordStrengthBar({ score }: { score: number }) {
  return (
    <View style={styles.track} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <View
        style={[styles.fill, { width: `${Math.max(score, 1) * 25}%`, backgroundColor: PASSWORD_STRENGTH_COLORS[score] }]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  track: { height: 4, borderRadius: 9999, overflow: 'hidden', backgroundColor: COLORS.barTrack },
  fill: { height: '100%' },
});
