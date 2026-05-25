import type { ComponentPropsWithoutRef } from 'react';
import type { BrandColor, GrayscaleScale } from '@/styles/theme/palette';

export type Breakpoint = 'mobile' | 'tablet' | 'desktop';

export type Responsive<T> =
  | T |
  Partial<Record<Breakpoint, T>>;

export type StackBackgroundValue =
  | string
  | {
    grayscale: GrayscaleScale;
  }
  | {
    brand: BrandColor;
  };

export type StackBackground = Responsive<StackBackgroundValue>;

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

export interface StackProps extends ComponentPropsWithoutRef<'div'> {
  direction?: Responsive<StackDirection>;
  justify?: Responsive<FlexPosition>;
  align?: Responsive<FlexPosition>;
  fullWidth?: Responsive<boolean>;
  fullHeight?: Responsive<boolean>;
  padding?: Responsive<PaddingValue>;
  spacing?: Responsive<number>;
  background?: StackBackground;
  className?: string;
  children?: React.ReactNode;
}

export type VStackProps = Omit<StackProps, 'direction'>;
export type HStackProps = Omit<StackProps, 'direction'>;

export interface DStackProps extends Omit<StackProps, 'direction'> {
  direction?: Responsive<StackDirection>;
}
