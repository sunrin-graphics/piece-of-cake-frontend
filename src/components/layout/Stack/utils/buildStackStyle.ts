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
import { resolveDimension } from './resolveDimension';
import { resolveAlign, resolveJustify } from './resolveFlexAlignment';
import { resolvePadding } from './resolvePadding';
import { resolveResponsive } from './resolveResponsive';
import { resolveRounded } from './resolveRounded';
import { resolveSize } from './resolveSize';

export interface StackStyleProps {
  direction?: Responsive<StackDirection>;
  justify?: Responsive<FlexPosition>;
  align?: Responsive<FlexPosition>;
  fullWidth?: Responsive<boolean>;
  fullHeight?: Responsive<boolean>;
  width?: number | string;
  height?: number | string;
  padding?: Responsive<PaddingValue>;
  spacing?: Responsive<number>;
  background?: Responsive<StackBackgroundValue>;
  rounded?: Responsive<number | string>;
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
  const rounded = resolveResponsive(props.rounded, breakpoint);
  const width = resolveDimension(props.width);
  const height = resolveDimension(props.height);

  return {
    flexDirection: direction === 'vertical' ? 'column' : 'row',
    justifyContent: resolveJustify(justify),
    ...resolveAlign(align),
    ...spacing != null ? { gap: `${spacing}px` } : {},
    ...resolvePadding(padding),
    ...resolveBackground(background),
    ...resolveRounded(rounded),
    ...width != null ? { width } : resolveSize('width', fullWidth),
    ...height != null ? { height } : resolveSize('height', fullHeight),
  };
}
