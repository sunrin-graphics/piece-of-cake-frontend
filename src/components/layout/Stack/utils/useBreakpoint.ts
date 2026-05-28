import { useSyncExternalStore } from 'react';
import type { Breakpoint } from '../types';
import { BREAKPOINTS } from './breakpoints';

function getBreakpoint(): Breakpoint {
  if (typeof window === 'undefined') {
    return 'mobile';
  }

  if (window.matchMedia(`(min-width: ${BREAKPOINTS.desktop}px)`).matches) {
    return 'desktop';
  }

  if (window.matchMedia(`(min-width: ${BREAKPOINTS.tablet}px)`).matches) {
    return 'tablet';
  }

  return 'mobile';
}

let currentBreakpoint: Breakpoint = getBreakpoint();

const listeners = new Set<() => void>;

if (typeof window !== 'undefined') {
  const tabletQuery = window.matchMedia(`(min-width: ${BREAKPOINTS.tablet}px)`);
  const desktopQuery = window.matchMedia(`(min-width: ${BREAKPOINTS.desktop}px)`);

  const update = () => {
    const next = getBreakpoint();

    if (next !== currentBreakpoint) {
      currentBreakpoint = next;

      for (const fn of listeners) fn();
    }
  };

  tabletQuery.addEventListener('change', update);

  desktopQuery.addEventListener('change', update);
}

function subscribe(callback: () => void) {
  listeners.add(callback);

  return () => {
    listeners.delete(callback);
  };
}

function getSnapshot() {
  return currentBreakpoint;
}

function getServerSnapshot(): Breakpoint {
  return 'mobile';
}

export function useBreakpoint(): Breakpoint {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
