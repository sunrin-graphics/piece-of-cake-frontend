import {
  Children,
  isValidElement,
  type ReactNode,
} from 'react';
import type { Breakpoint } from '@/components/layout/Stack/types';
import { useBreakpoint } from '@/components/layout/Stack/utils/useBreakpoint';

type ResponsiveSlotProps = {
  children?: ReactNode;
};

type ResponsiveSlotComponent = ((props: ResponsiveSlotProps) => null) & {
  breakpoint: Breakpoint;
};

function createResponsiveSlot(breakpoint: Breakpoint): ResponsiveSlotComponent {
  const ResponsiveSlot = (_props: ResponsiveSlotProps) => null;

  ResponsiveSlot.breakpoint = breakpoint;

  return ResponsiveSlot;
}

export const Mobile = createResponsiveSlot('mobile');
export const Tablet = createResponsiveSlot('tablet');
export const Desktop = createResponsiveSlot('desktop');

function isResponsiveSlot(type: unknown): type is ResponsiveSlotComponent {
  return typeof type === 'function' && 'breakpoint' in type;
}

function resolveResponsiveContent(
  slots: Partial<Record<Breakpoint, ReactNode>>,
  breakpoint: Breakpoint,
) {
  return slots[breakpoint] ??
    slots.mobile ??
    slots.tablet ??
    slots.desktop ??
    null;
}

export function Responsive({ children }: { children: ReactNode }) {
  const breakpoint = useBreakpoint();
  const slots: Partial<Record<Breakpoint, ReactNode>> = {};

  Children.forEach(children, (child) => {
    if (!isValidElement(child) || !isResponsiveSlot(child.type)) {
      return;
    }

    slots[child.type.breakpoint] = (child.props as ResponsiveSlotProps).children;
  });

  return <>{resolveResponsiveContent(slots, breakpoint)}</>;
}

export type { Breakpoint };
