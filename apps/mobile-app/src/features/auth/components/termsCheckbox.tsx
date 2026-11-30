import { StyleSheet, Text, View } from 'react-native';
import type { CreateAccountInput } from '@zimple/shared';
import { FormCheckbox } from '@/components/form/formCheckbox';
import { APP_NAME, COLORS, FONTS, SIGNUP_TEXT } from '@/lib/constants';

/** Terms of Service / Privacy Policy agreement, connected to the Create Account form. */
export function TermsCheckbox() {
  return (
    <View style={styles.wrap}>
      <FormCheckbox<CreateAccountInput> name="acceptTerms">
        <Text style={styles.text}>
          {SIGNUP_TEXT.termsIntro} {APP_NAME} <Text style={styles.link}>{SIGNUP_TEXT.termsOfService}</Text>,{' '}
          <Text style={styles.link}>{SIGNUP_TEXT.privacyPolicy}</Text>, {SIGNUP_TEXT.termsConsent}
        </Text>
      </FormCheckbox>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { paddingTop: 8, paddingBottom: 16 },
  text: { fontFamily: FONTS.regular, fontSize: 11, lineHeight: 18, color: COLORS.muted },
  link: { color: COLORS.teal },
});
