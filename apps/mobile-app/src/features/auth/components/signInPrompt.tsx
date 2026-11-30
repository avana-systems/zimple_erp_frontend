import { StyleSheet, Text } from 'react-native';
import { COLORS, FONTS, SIGNUP_TEXT } from '@/lib/constants';

export function SignInPrompt() {
  return (
    <Text style={styles.text}>
      {SIGNUP_TEXT.haveAccount} <Text style={styles.link}>{SIGNUP_TEXT.signIn}</Text>
    </Text>
  );
}

const styles = StyleSheet.create({
  text: { paddingTop: 8, textAlign: 'center', fontFamily: FONTS.regular, fontSize: 12, color: COLORS.muted },
  link: { fontFamily: FONTS.semibold, color: COLORS.link },
});
