import type { ComponentPropsWithoutRef } from 'react';
import type { Responsive } from '@/components/layout/Stack/types';

export type SeparatorDirection = 'horizontal' | 'vertical';

export interface SeparatorProps extends Omit<ComponentPropsWithoutRef<'div'>, 'color'> {
  color: string;
  width?: number;
  direction?: Responsive<SeparatorDirection>;
  className?: string;
}
