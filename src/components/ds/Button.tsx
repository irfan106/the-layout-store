import type { ButtonHTMLAttributes } from "react";
import { buttonClass, type ButtonSize, type ButtonTone } from "./button-styles";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  tone?: ButtonTone;
  size?: ButtonSize;
  /** Required so a button never submits a form by accident. */
  type: "button" | "submit" | "reset";
  busy?: boolean;
}

export function Button({ tone = "primary", size = "md", busy, className, children, ...rest }: ButtonProps) {
  return (
    <button aria-busy={busy || undefined} className={buttonClass(tone, size, className)} {...rest}>
      {children}
    </button>
  );
}
