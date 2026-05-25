import type {
  ComponentPropsWithoutRef,
  CSSProperties,
  ElementType,
  ReactNode,
} from 'react';
import type { Responsive } from '@/components/layout/Stack/types';
import type { TypographyFontFamily } from './utils/resolveCustomTypographyStyle';

export type CustomTypoStyleProps = {
  font?: Responsive<TypographyFontFamily>;
  weight?: Responsive<number>;
  size?: Responsive<number | string>;
  lineHeight?: Responsive<number | string>;
  letterSpacing?: Responsive<number | string>;
};

type CustomTypoBaseProps = CustomTypoStyleProps & {
  as?: ElementType;
  className?: string;
  children?: ReactNode;
  color?: string;
  whiteSpace?: CSSProperties['whiteSpace'];
  blendMode?: CSSProperties['mixBlendMode'];
};

export type CustomTypoProps = CustomTypoBaseProps &
  Omit<ComponentPropsWithoutRef<'span'>, keyof CustomTypoBaseProps>;
