import type { Breakpoint } from '../types';

export const BREAKPOINTS = {
  tablet: 768,
  desktop: 1024,
} as const;

export const BREAKPOINT_KEYS = new Set<Breakpoint>([
  'mobile', 'tablet', 'desktop',
]);
