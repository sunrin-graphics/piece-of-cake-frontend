import { joinClassNames } from '@/components/layout/Stack/utils/joinClassNames';
import { resolveResponsive } from '@/components/layout/Stack/utils/resolveResponsive';
import { useBreakpoint } from '@/components/layout/Stack/utils/useBreakpoint';
import type { SeparatorProps } from './types';

export function Separator({
  color,
  width = 1.5,
  direction = 'vertical',
  className,
  style,
  ...rest
}: SeparatorProps) {
  const breakpoint = useBreakpoint();
  const resolvedDirection = resolveResponsive(direction, breakpoint) ?? 'vertical';
  const isHorizontal = resolvedDirection === 'horizontal';

  return (
    <div
      aria-hidden
      className={joinClassNames(className)}
      style={{
        flexShrink: 0,
        alignSelf: 'stretch',
        backgroundColor: color,
        ...isHorizontal
          ? { height: width }
          : { width },
        ...style,
      }}
      {...rest}
    />
  );
}

export type {
  SeparatorDirection,
  SeparatorProps,
} from './types';
