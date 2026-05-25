import type { ElementType } from 'react';
import { joinClassNames } from '@/components/layout/Stack/utils/joinClassNames';
import { typographyConfig } from './config';
import type { TypographyProps } from './types';
import { resolveTypographyEffects } from './utils/resolveTypographyEffects';

export {
  CustomTypo,
} from './CustomTypo';

export function Typography({
  variant,
  as,
  className,
  children,
  color,
  whiteSpace,
  blendMode,
  style,
  ...rest
}: TypographyProps) {
  const { tag: defaultTag, className: typographyClassName } = typographyConfig[variant];
  const Component = (as ?? defaultTag) as ElementType;

  return (
    <Component
      className={joinClassNames(typographyClassName, className)}
      style={{
        ...resolveTypographyEffects({
          color,
          whiteSpace,
          blendMode,
        }),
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
export type {
  CustomTypoProps,
  CustomTypoStyleProps,
} from './customTypo.types';
export type {
  TypographyFontFamily,
} from './utils/resolveCustomTypographyStyle';

