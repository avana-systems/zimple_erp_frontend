"use client";

import { useState, type ComponentProps } from "react";
import { Eye, EyeOff } from "lucide-react";
import { FORM_TEXT } from "@/lib/constants";
import { TextInput } from "./textInput";

/** Text input with an eye button that shows or hides the password. */
export function PasswordInput(props: Omit<ComponentProps<"input">, "type">) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative">
      <TextInput type={visible ? "text" : "password"} className="pr-10" {...props} />
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        aria-label={visible ? FORM_TEXT.hidePassword : FORM_TEXT.showPassword}
        className="absolute right-1 bottom-2.5 text-blue-600"
      >
        {visible ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
      </button>
    </div>
  );
}
