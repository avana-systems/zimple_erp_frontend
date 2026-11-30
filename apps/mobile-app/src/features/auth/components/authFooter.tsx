import { StyleSheet, Text } from 'react-native';
import { COLORS, COPYRIGHT_NOTICE, FONTS } from '@/lib/constants';

export function AuthFooter() {
  return (
    <Text style={styles.text}>
      {COPYRIGHT_NOTICE}
    </Text>
  );
}

const styles = StyleSheet.create({
  text: {
    paddingVertical: 16,
    textAlign: 'center',
    fontFamily: FONTS.regular,
    fontSize: 12,
    lineHeight: 16,
    color: COLORS.footerText,
  },
});
