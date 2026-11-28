import Link, { type LinkProps } from "next/link";
import type { AnchorHTMLAttributes } from "react";
import { buttonClass, type ButtonSize, type ButtonTone } from "./button-styles";

export interface ButtonLinkProps
  extends LinkProps,
    Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps> {
  tone?: ButtonTone;
  size?: ButtonSize;
}

/** A link that looks like a Button. Use for navigation, Button for actions. */
export function ButtonLink({ tone = "primary", size = "md", className, children, ...rest }: ButtonLinkProps) {
  return (
    <Link className={buttonClass(tone, size, className)} {...rest}>
      {children}
    </Link>
  );
}
