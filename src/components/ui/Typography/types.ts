import type {
  ComponentPropsWithoutRef,
  CSSProperties,
  ElementType,
  ReactNode,
} from 'react';
import type { Responsive } from '@/components/layout/Stack/types';
import type { TypographyVariant } from './config';

type TypographyBaseProps = {
  as?: ElementType;
  className?: string;
  children?: ReactNode;
  color?: string;
  textAlign?: CSSProperties['textAlign'];
  whiteSpace?: CSSProperties['whiteSpace'];
  nowrap?: boolean;
  truncate?: boolean;
  lineClamp?: number;
  blendMode?: CSSProperties['mixBlendMode'];
};

export type TypographyProps = TypographyBaseProps &
  Omit<ComponentPropsWithoutRef<'span'>, keyof TypographyBaseProps> & {
    variant: Responsive<TypographyVariant>;
  };
