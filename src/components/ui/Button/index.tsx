import * as s from './styles.css';
import { colorVars } from '@/styles/theme/colors.css';
import { interactive } from '@/styles/interactive.css';

import clsx from 'clsx';
import type React from 'react';
import type { ButtonHTMLAttributes } from 'react';
import { Link } from 'react-router';
import { HStack } from '@/components/layout/Stack';
import { Typography } from '@/components/ui/Typography';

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
    href,
    disabled,
    ...rest
  } = props;

  const button = (
    <button
      {...rest}
      disabled={disabled}
      className={clsx(disabled && s.opacity)}
    >
      <HStack
        align='center'
        background={colorVars.brand.webBack}
        rounded={100}
        spacing={4}
        className={clsx(!disabled && interactive)}
        padding={{
          left: 20, right: 24, top: 12, bottom: 12,
        }}
      >
        {leading}

        <Typography
          color={colorVars.brand.chocolate}
          variant={{
            desktop: 'body.accent', tablet: 'body.accent', mobile: 'body.paragraph',
          }}
        >
          {children}
        </Typography>

        {trailing}
      </HStack>
    </button>
  );

  if (href) {
    return (
      <Link
        to={href}
      >
        {button}
      </Link>
    );
  }

  return button;
}
