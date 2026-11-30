import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { COLORS, FONTS, SIGNUP_TEXT } from '@/lib/constants';

type AuthCardProps = { title: string; subtitle: string; children: ReactNode };

/** White card with the dotted title, subtitle and close button. */
export function AuthCard({ title, subtitle, children }: AuthCardProps) {
  return (
    <View style={styles.card}>
      <Pressable accessibilityRole="button" accessibilityLabel={SIGNUP_TEXT.dismiss} hitSlop={8} style={styles.close}>
        <Ionicons name="close" size={20} color={COLORS.tealLight} />
      </Pressable>
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <View style={styles.dot} />
          <Text style={styles.title} accessibilityRole="header">
            {title}
          </Text>
          <View style={styles.dot} />
        </View>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    backgroundColor: COLORS.white,
    padding: 24,
    boxShadow: COLORS.cardShadow,
  },
  close: { position: 'absolute', top: 14, right: 14, padding: 6, zIndex: 1 },
  header: { alignItems: 'center', gap: 4, paddingTop: 4, paddingBottom: 24 },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: COLORS.tealLight },
  title: { fontFamily: FONTS.bold, fontSize: 22, lineHeight: 30, letterSpacing: -0.6, color: COLORS.teal },
  subtitle: { fontFamily: FONTS.regular, fontSize: 12, lineHeight: 16, color: COLORS.muted, textAlign: 'center' },
});
