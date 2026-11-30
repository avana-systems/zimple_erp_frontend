import { StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { COLORS, FONTS, TRUST_BADGES } from '@/lib/constants';

/** Security and compliance badges under the card. */
export function TrustBadges() {
  return (
    <View style={styles.row}>
      <View style={styles.badge}>
        <Ionicons name="shield-checkmark" size={16} color={COLORS.mint} />
        <Text style={styles.text}>{TRUST_BADGES[0]}</Text>
      </View>
      <View style={styles.badge}>
        <Ionicons name="checkmark" size={16} color={COLORS.mint} />
        <Text style={styles.text}>{TRUST_BADGES[1]}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', columnGap: 24, rowGap: 8 },
  badge: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  text: { fontFamily: FONTS.regular, fontSize: 12, lineHeight: 16, color: COLORS.whiteA80 },
});
