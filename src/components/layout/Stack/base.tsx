import type { ElementType } from 'react';
import { stackBase } from './base.css.ts';
import type { StackProps } from './types';
import { buildStackStyle } from './utils/buildStackStyle';
import { joinClassNames } from './utils/joinClassNames';
import { useBreakpoint } from './utils/useBreakpoint';

export function Stack({
  as,
  direction = 'vertical',
  justify = 'start',
  align = 'start',
  fullWidth = false,
  fullHeight = false,
  width,
  height,
  padding,
  spacing,
  background,
  rounded,
  className,
  style,
  children,
  ...rest
}: StackProps) {
  const breakpoint = useBreakpoint();
  const Component = (as ?? 'div') as ElementType;

  const stackStyle = buildStackStyle({
    direction,
    justify,
    align,
    fullWidth,
    fullHeight,
    width,
    height,
    padding,
    spacing,
    background,
    rounded,
  }, breakpoint);

  return (
    <Component
      className={joinClassNames(stackBase, className)}
      style={{
        ...stackStyle, ...style,
      }}
      {...rest}
    >
      {children}
    </Component>
  );
}
