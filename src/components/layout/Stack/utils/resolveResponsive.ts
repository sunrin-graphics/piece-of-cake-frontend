import type { Breakpoint, Responsive } from '../types';
import { BREAKPOINT_KEYS } from './breakpoints';

function isBreakpointObject(value: object): value is Partial<Record<Breakpoint, unknown>> {
  const keys = Object.keys(value);

  return keys.length > 0 && keys.every(key => BREAKPOINT_KEYS.has(key as Breakpoint));
}

export function resolveResponsive<T>(value: Responsive<T> | undefined,
  breakpoint: Breakpoint): T | undefined {
  if (value == null) {
    return undefined;
  }

  if (typeof value !== 'object' || Array.isArray(value)) {
    return value as T;
  }

  if (isBreakpointObject(value)) {
    const breakpointValue = value as Partial<Record<Breakpoint, T>>;

    return breakpointValue[breakpoint] ??
      breakpointValue.mobile ??
      breakpointValue.tablet ??
      breakpointValue.desktop;
  }

  return value as T;
}
