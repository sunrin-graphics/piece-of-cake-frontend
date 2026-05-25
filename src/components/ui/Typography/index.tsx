import type { ElementType } from 'react';
import { joinClassNames } from '@/components/layout/Stack/utils/joinClassNames';
import { typographyConfig } from './config';
import type { TypographyProps } from './types';

export function Typography({
  variant,
  as,
  className,
  children,
  color,
  whiteSpace,
  style,
  ...rest
}: TypographyProps) {
  const { tag: defaultTag, className: typographyClassName } = typographyConfig[variant];
  const Component = (as ?? defaultTag) as ElementType;

  return (
    <Component
      className={joinClassNames(typographyClassName, className)}
      style={{
        ...color ? { color } : {},
        ...whiteSpace ? { whiteSpace } : {},
        ...style,
      }}
      {...rest}
    >
      {children}
    </Component>
  );
}

export type {
  TypographyVariant,
} from './config';
export type {
  TypographyProps,
} from './types';

