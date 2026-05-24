import { stackBase } from './base.css.ts';
import type { StackProps } from './types';
import { buildStackStyle } from './utils/buildStackStyle';
import { joinClassNames } from './utils/joinClassNames';
import { useBreakpoint } from './utils/useBreakpoint';

export function Stack({
  direction = 'vertical',
  justify = 'start',
  align = 'start',
  fullWidth = 'fit',
  fullHeight = 'fit',
  padding,
  spacing,
  className,
  style,
  children,
  ...rest
}: StackProps) {
  const breakpoint = useBreakpoint();

  const stackStyle = buildStackStyle({
    direction,
    justify,
    align,
    fullWidth,
    fullHeight,
    padding,
    spacing,
  }, breakpoint);

  return (
    <div
      className={joinClassNames(stackBase, className)}
      style={{
        ...stackStyle, ...style,
      }}
      {...rest}
    >
      {children}
    </div>
  );
}
