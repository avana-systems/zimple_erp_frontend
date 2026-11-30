import { Pressable, StyleSheet, Text, View } from 'react-native';
import { COLORS, FONTS, SELECTED_PLAN, SIGNUP_TEXT } from '@/lib/constants';
import { formatPlanDetails } from '@zimple/shared';

/** Glass box showing the plan picked before sign-up. */
export function PlanSummary() {
  return (
    <View style={styles.box}>
      <View style={styles.row}>
        <View style={styles.dot} />
        <Text style={styles.text}>
          <Text style={styles.name}>{SELECTED_PLAN.name}</Text>
          <Text style={{ color: COLORS.cyanPale }}>
            {' '}
            — {formatPlanDetails(SELECTED_PLAN)}
          </Text>
        </Text>
      </View>
      <View style={styles.footer}>
        <View style={styles.trial}>
          <Text style={styles.trialText}>{SELECTED_PLAN.trialDays}
            {SIGNUP_TEXT.freeTrialSuffix}</Text>
        </View>
        <Pressable accessibilityRole="button">
          <Text style={styles.change}>{SIGNUP_TEXT.changePlan}</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    gap: 8,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.whiteA25,
    backgroundColor: COLORS.whiteA15,
    paddingHorizontal: 16,
    paddingVertical: 11,
  },
  row: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  dot: { width: 10, height: 10, marginTop: 5, borderRadius: 5, backgroundColor: COLORS.cyanText },
  text: { flex: 1, fontFamily: FONTS.regular, fontSize: 14, lineHeight: 20, letterSpacing: 0.35, color: COLORS.white },
  name: { fontFamily: FONTS.bold },
  footer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  trial: {
    borderRadius: 9999,
    borderWidth: 1,
    borderColor: COLORS.trialBorder,
    backgroundColor: COLORS.trialBg,
    paddingHorizontal: 9,
  },
  trialText: { fontFamily: FONTS.semibold, fontSize: 11, lineHeight: 20, color: COLORS.trialText },
  change: {
    fontFamily: FONTS.semibold,
    fontSize: 12,
    lineHeight: 16,
    color: COLORS.cyanText,
    textDecorationLine: 'underline',
  },
});
