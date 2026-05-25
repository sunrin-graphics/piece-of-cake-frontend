import { Children, isValidElement, type ReactNode } from 'react';
import { useBreakpoint } from '@/components/layout/Stack/utils/useBreakpoint';
import type { Breakpoint, ResponsiveSlotProps } from './types';
import { isResponsiveSlot, resolveResponsiveContent } from './utils';

export function Responsive({ children }: {
  children: ReactNode;
}) {
  const breakpoint = useBreakpoint();
  const slots: Partial<Record<Breakpoint, ReactNode>> = {};

  Children.forEach(children, child => {
    if (!isValidElement(child) || !isResponsiveSlot(child.type)) {
      return;
    }

    slots[child.type.breakpoint] = (child.props as ResponsiveSlotProps).children;
  });

  return <>{resolveResponsiveContent(slots, breakpoint)}</>;
}
