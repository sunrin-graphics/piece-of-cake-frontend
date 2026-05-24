import type { ComponentPropsWithoutRef } from 'react';

export type Breakpoint = 'mobile' | 'tablet' | 'desktop';

export type Responsive<T> =
  | T |
  Partial<Record<Breakpoint, T>>;

export type FlexPosition =
  | 'center' |
  'start' |
  'end' |
  'between' |
  'evenly' |
  'around';

export type StackDirection = 'vertical' | 'horizontal';

export type PaddingSides = {
  top?: number;
  right?: number;
  bottom?: number;
  left?: number;
};

export type PaddingValue =
  | number |
  [number] |
  [number, number] |
  [number, number, number, number] |
  PaddingSides;

export type SizeMode = 'fit' | 'full';

export interface StackProps extends ComponentPropsWithoutRef<'div'> {
  direction?: Responsive<StackDirection>;
  justify?: Responsive<FlexPosition>;
  align?: Responsive<FlexPosition>;
  fullWidth?: Responsive<SizeMode>;
  fullHeight?: Responsive<SizeMode>;
  padding?: Responsive<PaddingValue>;
  spacing?: Responsive<number>;
  className?: string;
  children?: React.ReactNode;
}

export type VStackProps = Omit<StackProps, 'direction'>;
export type HStackProps = Omit<StackProps, 'direction'>;

export interface DStackProps extends Omit<StackProps, 'direction'> {
  direction?: Responsive<StackDirection>;
}
