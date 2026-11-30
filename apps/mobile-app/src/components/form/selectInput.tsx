import { useState } from 'react';
import { FlatList, Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { COLORS, FONTS } from '@/lib/constants';

type SelectOption = { value: string; label: string };

type SelectInputProps = {
  value: string;
  onChange: (value: string) => void;
  options: readonly SelectOption[];
  accessibilityLabel: string;
  variant?: 'default' | 'compact';
};

/** Tappable field that opens a list of options, in the full-width or compact (calling code) style. */
export function SelectInput({ value, onChange, options, accessibilityLabel, variant = 'default' }: SelectInputProps) {
  const [open, setOpen] = useState(false);
  const selected = options.find((o) => o.value === value)?.label ?? value;
  const compact = variant === 'compact';

  return (
    <>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        onPress={() => setOpen(true)}
        style={[styles.trigger, compact ? styles.compact : styles.default]}
      >
        <Text style={compact ? styles.compactText : styles.defaultText}>{selected}</Text>
        <Ionicons name="chevron-down" size={compact ? 14 : 16} color={COLORS.muted} />
      </Pressable>

      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <Pressable style={styles.backdrop} onPress={() => setOpen(false)}>
          <View style={styles.sheet}>
            <Text style={styles.sheetTitle}>{accessibilityLabel}</Text>
            <FlatList
              data={options}
              keyExtractor={(o) => o.value}
              renderItem={({ item }) => (
                <Pressable
                  style={styles.option}
                  onPress={() => {
                    onChange(item.value);
                    setOpen(false);
                  }}
                >
                  <Text style={styles.optionText}>{item.label}</Text>
                  {item.value === value && <Ionicons name="checkmark" size={18} color={COLORS.teal} />}
                </Pressable>
              )}
            />
          </View>
        </Pressable>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  trigger: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderBottomWidth: 1 },
  default: {
    width: '100%',
    borderBottomColor: COLORS.inputBorder,
    backgroundColor: COLORS.selectBg,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  compact: { gap: 6, borderBottomColor: COLORS.codeBorder, paddingVertical: 10, paddingLeft: 2 },
  defaultText: { fontFamily: FONTS.regular, fontSize: 16, lineHeight: 24, color: COLORS.heading },
  compactText: { fontFamily: FONTS.semibold, fontSize: 12, lineHeight: 16, color: COLORS.codeText },
  backdrop: { flex: 1, justifyContent: 'flex-end', backgroundColor: COLORS.backdrop },
  sheet: { backgroundColor: COLORS.white, borderTopLeftRadius: 16, borderTopRightRadius: 16, padding: 20, paddingBottom: 36 },
  sheetTitle: { fontFamily: FONTS.bold, fontSize: 14, color: COLORS.label, marginBottom: 8 },
  option: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 14 },
  optionText: { fontFamily: FONTS.regular, fontSize: 16, color: COLORS.heading },
});
