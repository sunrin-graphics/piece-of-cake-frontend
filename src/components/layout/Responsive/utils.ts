import type { ReactNode } from 'react';
import type { Breakpoint, ResponsiveSlotComponent } from './types';

export function isResponsiveSlot(type: unknown): type is ResponsiveSlotComponent {
  return typeof type === 'function' && 'breakpoint' in type;
}

export function resolveResponsiveContent(slots: Partial<Record<Breakpoint, ReactNode>>,
  breakpoint: Breakpoint) {
  return slots[breakpoint] ??
    slots.mobile ??
    slots.tablet ??
    slots.desktop ??
    null;
}
