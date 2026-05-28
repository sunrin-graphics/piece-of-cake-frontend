import type { ElementType } from 'react';
import { joinClassNames } from '@/components/layout/Stack/utils/joinClassNames';
import { resolveResponsive } from '@/components/layout/Stack/utils/resolveResponsive';
import { useBreakpoint } from '@/components/layout/Stack/utils/useBreakpoint';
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
  textAlign,
  whiteSpace,
  nowrap,
  truncate,
  lineClamp,
  blendMode,
  style,
  ...rest
}: TypographyProps) {
  const breakpoint = useBreakpoint();
  const resolvedVariant = resolveResponsive(variant, breakpoint) ?? 'body.default';
  const { tag: defaultTag, className: typographyClassName } = typographyConfig[resolvedVariant];
  const Component = (as ?? defaultTag) as ElementType;

  return (
    <Component
      className={joinClassNames(typographyClassName, className)}
      style={{
        ...resolveTypographyEffects({
          color,
          textAlign,
          whiteSpace,
          nowrap,
          truncate,
          lineClamp,
          blendMode,
        }),
        ...truncate ? { minWidth: 0 } : {},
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

