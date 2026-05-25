import type { ElementType } from 'react';
import { joinClassNames } from '@/components/layout/Stack/utils/joinClassNames';
import { useBreakpoint } from '@/components/layout/Stack/utils/useBreakpoint';
import type { CustomTypoProps } from './customTypo.types';
import { buildCustomTypoStyle } from './utils/buildCustomTypoStyle';
import { resolveTypographyEffects } from './utils/resolveTypographyEffects';

export function CustomTypo({
  as = 'span',
  font,
  weight,
  size,
  lineHeight,
  letterSpacing,
  className,
  children,
  color,
  whiteSpace,
  blendMode,
  style,
  ...rest
}: CustomTypoProps) {
  const breakpoint = useBreakpoint();
  const Component = as as ElementType;

  return (
    <Component
      className={joinClassNames(className)}
      style={{
        ...buildCustomTypoStyle({
          font,
          weight,
          size,
          lineHeight,
          letterSpacing,
        }, breakpoint),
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
