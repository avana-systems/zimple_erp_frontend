import { StyleSheet, View, type TextInputProps } from 'react-native';
import { SelectInput } from '@/components/form/selectInput';
import { TextInput } from '@/components/form/textInput';
import { CALLING_CODES, SIGNUP_TEXT } from '@/lib/constants';

type PhoneInputProps = TextInputProps & {
  callingCode: string;
  onCallingCodeChange: (code: string) => void;
  invalid?: boolean;
};

/** Calling-code picker next to the mobile number input. */
export function PhoneInput({ callingCode, onCallingCodeChange, ...inputProps }: PhoneInputProps) {
  return (
    <View style={styles.row}>
      <SelectInput
        variant="compact"
        accessibilityLabel={SIGNUP_TEXT.callingCode}
        options={CALLING_CODES}
        value={callingCode}
        onChange={onCallingCodeChange}
      />
      <TextInput keyboardType="phone-pad" {...inputProps} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'flex-end', gap: 8 },
});
