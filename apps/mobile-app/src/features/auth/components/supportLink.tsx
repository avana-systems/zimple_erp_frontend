import { Pressable, StyleSheet } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { COLORS, SIGNUP_TEXT } from '@/lib/constants';

/** "Need Assistance?" button in the header (icon only on phones). */
export function SupportLink() {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={SIGNUP_TEXT.needAssistance} hitSlop={8} style={styles.pill}>
      <Ionicons name="headset-outline" size={16} color={COLORS.helpText} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pill: { borderRadius: 9999, backgroundColor: COLORS.whiteA10, paddingHorizontal: 14, paddingVertical: 8 },
});
