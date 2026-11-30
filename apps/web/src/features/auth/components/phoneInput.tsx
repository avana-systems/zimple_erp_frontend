import type { ComponentProps } from "react";
import { TextInput } from "@/components/form/textInput";
import { SelectInput } from "@/components/form/selectInput";
import { CALLING_CODES, SIGNUP_TEXT } from "@/lib/constants";

type PhoneInputProps = ComponentProps<"input"> & {
  callingCodeProps: ComponentProps<"select">;
};

/** Calling-code dropdown next to the mobile number input. */
export function PhoneInput({ callingCodeProps, ...inputProps }: PhoneInputProps) {
  return (
    <div className="flex items-end gap-2">
      <SelectInput
        variant="compact"
        aria-label={SIGNUP_TEXT.callingCode}
        options={CALLING_CODES}
        {...callingCodeProps}
      />
      <TextInput type="tel" inputMode="numeric" {...inputProps} />
    </div>
  );
}
