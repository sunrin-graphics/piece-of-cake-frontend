import type { CSSProperties } from 'react';
import type {
  Breakpoint,
  FlexPosition,
  PaddingValue,
  Responsive,
  StackBackgroundValue,
  StackDirection,
} from '../types';
import { resolveBackground } from './resolveBackground';
import { resolveAlign, resolveJustify } from './resolveFlexAlignment';
import { resolvePadding } from './resolvePadding';
import { resolveResponsive } from './resolveResponsive';
import { resolveSize } from './resolveSize';

export interface StackStyleProps {
  direction?: Responsive<StackDirection>;
  justify?: Responsive<FlexPosition>;
  align?: Responsive<FlexPosition>;
  fullWidth?: Responsive<boolean>;
  fullHeight?: Responsive<boolean>;
  padding?: Responsive<PaddingValue>;
  spacing?: Responsive<number>;
  background?: Responsive<StackBackgroundValue>;
}

export function buildStackStyle(props: StackStyleProps,
  breakpoint: Breakpoint): CSSProperties {
  const direction = resolveResponsive(props.direction, breakpoint) ?? 'vertical';
  const justify = resolveResponsive(props.justify, breakpoint) ?? 'start';
  const align = resolveResponsive(props.align, breakpoint) ?? 'start';
  const fullWidth = resolveResponsive(props.fullWidth, breakpoint) ?? false;
  const fullHeight = resolveResponsive(props.fullHeight, breakpoint) ?? false;
  const padding = resolveResponsive(props.padding, breakpoint);
  const spacing = resolveResponsive(props.spacing, breakpoint);
  const background = resolveResponsive(props.background, breakpoint);

  return {
    flexDirection: direction === 'vertical' ? 'column' : 'row',
    justifyContent: resolveJustify(justify),
    ...resolveAlign(align),
    ...spacing != null ? { gap: `${spacing}px` } : {},
    ...resolvePadding(padding),
    ...resolveBackground(background),
    ...resolveSize('width', fullWidth),
    ...resolveSize('height', fullHeight),
  };
}
