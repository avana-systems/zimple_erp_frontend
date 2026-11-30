import { useState } from 'react';
import { Pressable, StyleSheet, View, type TextInputProps } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { COLORS, FORM_TEXT } from '@/lib/constants';
import { TextInput } from './textInput';

type PasswordInputProps = Omit<TextInputProps, 'secureTextEntry'> & { invalid?: boolean };

/** Text input with an eye button that shows or hides the password. */
export function PasswordInput(props: PasswordInputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <View style={styles.wrapper}>
      <TextInput secureTextEntry={!visible} style={styles.input} {...props} />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={visible ? FORM_TEXT.hidePassword : FORM_TEXT.showPassword}
        onPress={() => setVisible((v) => !v)}
        hitSlop={8}
        style={styles.toggle}
      >
        <Ionicons name={visible ? 'eye-off' : 'eye'} size={20} color={COLORS.link} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { flexDirection: 'row', alignItems: 'center' },
  input: { paddingRight: 40 },
  toggle: { position: 'absolute', right: 4, bottom: 10 },
});
