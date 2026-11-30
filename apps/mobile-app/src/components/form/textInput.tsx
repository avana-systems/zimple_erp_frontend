import { useState } from 'react';
import { StyleSheet, TextInput as RNTextInput, type TextInputProps as RNTextInputProps } from 'react-native';
import { COLORS, FONTS } from '@/lib/constants';

type TextInputProps = RNTextInputProps & { invalid?: boolean };

/** Underlined text input from the Figma design. */
export function TextInput({ invalid, style, onFocus, onBlur, ...props }: TextInputProps) {
  const [focused, setFocused] = useState(false);

  return (
    <RNTextInput
      placeholderTextColor={COLORS.placeholder}
      onFocus={(e) => {
        setFocused(true);
        onFocus?.(e);
      }}
      onBlur={(e) => {
        setFocused(false);
        onBlur?.(e);
      }}
      style={[
        styles.input,
        focused && { borderBottomColor: COLORS.teal },
        invalid && { borderBottomColor: COLORS.error },
        style,
      ]}
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    flex: 1,
    minWidth: 0,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.inputBorder,
    backgroundColor: COLORS.white,
    paddingHorizontal: 12,
    paddingTop: 9,
    paddingBottom: 11,
    fontFamily: FONTS.regular,
    fontSize: 16,
    color: COLORS.heading,
  },
});
