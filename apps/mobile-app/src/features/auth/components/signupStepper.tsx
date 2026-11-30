import { Fragment } from 'react';
import { StyleSheet, View } from 'react-native';
import { COLORS, SIGNUP_STEPS, SIGNUP_TEXT } from '@/lib/constants';
import { getStepProgress } from '@zimple/shared';
import { StepIndicator } from './stepIndicator';

/** Steps with a progress line between them; `current` is 0-based. */
export function SignupStepper({ current }: { current: number }) {
  const progress = getStepProgress(current, SIGNUP_STEPS.length);

  return (
    <View style={styles.row} accessibilityLabel={SIGNUP_TEXT.steps}>
      {SIGNUP_STEPS.map((label, index) => (
        <Fragment key={label}>
          {index > 0 && (
            <View style={styles.lineWrap}>
              <View style={styles.track}>
                <View style={[styles.fill, { width: `${progress}%` }]} />
              </View>
            </View>
          )}
          <StepIndicator number={index + 1} label={label} active={index === current} />
        </Fragment>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8 },
  lineWrap: { flex: 1, paddingHorizontal: 12 },
  track: { height: 2, borderRadius: 9999, backgroundColor: COLORS.whiteA30 },
  fill: { height: '100%', borderRadius: 9999, backgroundColor: COLORS.white },
});
