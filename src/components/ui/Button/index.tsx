import type React from 'react';
import type { ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
  children: string;
  href?: string;
  disabled?: boolean;
}

export function Button(props: ButtonProps) {
  const {
    leading,
    trailing,
    children,
    disabled,
    ...rest
  } = props;

  return (
    <button
      {...rest}
      disabled={disabled}
    >
      {leading}
      {children}
      {trailing}
    </button>
  );
}
