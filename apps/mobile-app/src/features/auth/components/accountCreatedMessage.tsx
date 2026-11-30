import { StyleSheet, Text, View } from 'react-native';
import { COLORS, FONTS, SIGNUP_STEPS, SIGNUP_TEXT } from '@/lib/constants';

/** Shown after step 1 is valid, until step 2 exists. */
export function AccountCreatedMessage({ name }: { name: string }) {
  return (
    <View accessibilityRole="alert" style={styles.box}>
      <Text style={styles.text}>
        {SIGNUP_TEXT.accountCreatedFor} <Text style={styles.bold}>{name}</Text>. {SIGNUP_STEPS[1]}{' '}
        {SIGNUP_TEXT.nextStepComing}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { borderRadius: 8, backgroundColor: COLORS.tealSoft, padding: 16 },
  text: { fontFamily: FONTS.regular, fontSize: 14, lineHeight: 20, color: COLORS.tealDark },
  bold: { fontFamily: FONTS.bold },
});
