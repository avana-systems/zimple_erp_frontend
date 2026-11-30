import { StyleSheet, Text, View } from 'react-native';
import { APP_NAME, APP_TAGLINE, BRAND_MARK, COLORS, FONTS } from '@/lib/constants';

/** "L." badge with the LokaERP wordmark and tagline. */
export function BrandLogo() {
  return (
    <View style={styles.row} accessibilityRole="header" accessibilityLabel={APP_NAME}>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>
          <Text style={{ color: COLORS.teal }}>{BRAND_MARK.initial}</Text>
          <Text style={{ color: COLORS.cyan }}>.</Text>
        </Text>
      </View>
      <View>
        <Text style={styles.name}>
          {BRAND_MARK.wordmark}
          <Text style={{ color: COLORS.mint }}>{BRAND_MARK.wordmarkAccent}</Text>
        </Text>
        <Text style={styles.tagline}>{APP_TAGLINE}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  badge: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: COLORS.softShadow,
  },
  badgeText: { fontFamily: FONTS.extrabold, fontSize: 20, letterSpacing: -1 },
  name: { fontFamily: FONTS.bold, fontSize: 20, lineHeight: 22, letterSpacing: -0.5, color: COLORS.white },
  tagline: {
    fontFamily: FONTS.semibold,
    fontSize: 10,
    lineHeight: 15,
    letterSpacing: 0.5,
    color: COLORS.cyanPale,
    textTransform: 'uppercase',
  },
});
