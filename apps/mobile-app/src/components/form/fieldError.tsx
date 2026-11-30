import { StyleSheet, Text } from 'react-native';
import { COLORS, FONTS } from '@/lib/constants';

/** Red validation message under a field. */
export function FieldError({ message }: { message: string }) {
  return (
    <Text accessibilityLiveRegion="polite" style={styles.error}>
      {message}
    </Text>
  );
}

const styles = StyleSheet.create({
  error: { fontFamily: FONTS.regular, fontSize: 12, color: COLORS.error },
});
