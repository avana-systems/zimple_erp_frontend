import { Pressable, StyleSheet, Text } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, CTA_GRADIENT, FONTS } from '@/lib/constants';

type GradientButtonProps = { label: string; onPress: () => void; disabled?: boolean };

/** Full-width cyan-teal call-to-action button. */
export function GradientButton({ label, onPress, disabled }: GradientButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [styles.pressable, (pressed || disabled) && styles.dimmed]}
    >
      <LinearGradient
        colors={CTA_GRADIENT}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.gradient}
      >
        <Text style={styles.label}>{label}</Text>
      </LinearGradient>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressable: { borderRadius: 8, boxShadow: COLORS.softShadow },
  dimmed: { opacity: 0.8 },
  gradient: { borderRadius: 8, paddingVertical: 14, paddingHorizontal: 24, alignItems: 'center' },
  label: {
    fontFamily: FONTS.bold,
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0.7,
    color: COLORS.white,
    textTransform: 'uppercase',
  },
});
