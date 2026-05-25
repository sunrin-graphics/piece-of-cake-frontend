import type { ReactNode } from 'react';
import type { Breakpoint } from '@/components/layout/Stack/types';

export type {
  Breakpoint,
};

export type ResponsiveSlotProps = {
  children?: ReactNode;
};

export type ResponsiveSlotComponent = ((props: ResponsiveSlotProps) => null) & {
  breakpoint: Breakpoint;
};
