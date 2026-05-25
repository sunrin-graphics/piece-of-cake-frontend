import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react';
import type { BrandColor, GrayscaleScale } from '@/styles/theme/palette';

export type Breakpoint = 'mobile' | 'tablet' | 'desktop';

export type Responsive<T> =
  | T |
  Partial<Record<Breakpoint, T>>;

export type StackBackgroundLayer =
  | string |
  {
    grayscale: GrayscaleScale;
  } |
  {
    brand: BrandColor;
  };

export type StackBackgroundValue = StackBackgroundLayer | StackBackgroundLayer[];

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

type StackBaseProps = {
  as?: ElementType;
  direction?: Responsive<StackDirection>;
  justify?: Responsive<FlexPosition>;
  align?: Responsive<FlexPosition>;
  fullWidth?: Responsive<boolean>;
  fullHeight?: Responsive<boolean>;
  width?: number | string;
  height?: number | string;
  padding?: Responsive<PaddingValue>;
  spacing?: Responsive<number>;
  background?: StackBackground;
  rounded?: Responsive<number | string>;
  className?: string;
  children?: ReactNode;
};

export type StackProps = StackBaseProps &
  Omit<ComponentPropsWithoutRef<'div'>, keyof StackBaseProps>;

export type VStackProps = Omit<StackProps, 'direction'>;
export type HStackProps = Omit<StackProps, 'direction'>;

export interface DStackProps extends Omit<StackProps, 'direction'> {
  direction?: Responsive<StackDirection>;
}
