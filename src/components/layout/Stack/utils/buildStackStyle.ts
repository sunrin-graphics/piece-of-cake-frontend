import type { CSSProperties } from 'react';
import type {
  Breakpoint,
  FlexPosition,
  PaddingValue,
  Responsive,
  SizeMode,
  StackDirection,
} from '../types';
import { resolveAlign, resolveJustify } from './resolveFlexAlignment';
import { resolvePadding } from './resolvePadding';
import { resolveResponsive } from './resolveResponsive';
import { resolveSize } from './resolveSize';

export interface StackStyleProps {
  direction?: Responsive<StackDirection>;
  justify?: Responsive<FlexPosition>;
  align?: Responsive<FlexPosition>;
  fullWidth?: Responsive<SizeMode>;
  fullHeight?: Responsive<SizeMode>;
  padding?: Responsive<PaddingValue>;
  spacing?: Responsive<number>;
}

export function buildStackStyle(props: StackStyleProps,
  breakpoint: Breakpoint): CSSProperties {
  const direction = resolveResponsive(props.direction, breakpoint) ?? 'vertical';
  const justify = resolveResponsive(props.justify, breakpoint) ?? 'start';
  const align = resolveResponsive(props.align, breakpoint) ?? 'start';
  const fullWidth = resolveResponsive(props.fullWidth, breakpoint) ?? 'fit';
  const fullHeight = resolveResponsive(props.fullHeight, breakpoint) ?? 'fit';
  const padding = resolveResponsive(props.padding, breakpoint);
  const spacing = resolveResponsive(props.spacing, breakpoint);

  return {
    flexDirection: direction === 'vertical' ? 'column' : 'row',
    justifyContent: resolveJustify(justify),
    ...resolveAlign(align),
    ...spacing != null ? { gap: `${spacing}px` } : {},
    ...resolvePadding(padding),
    ...resolveSize('width', fullWidth),
    ...resolveSize('height', fullHeight),
  };
}
