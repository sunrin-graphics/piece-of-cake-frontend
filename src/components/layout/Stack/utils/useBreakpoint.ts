import { useEffect, useState } from 'react';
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

export function useBreakpoint(): Breakpoint {
  const [breakpoint, setBreakpoint] = useState<Breakpoint>(getBreakpoint);

  useEffect(() => {
    const tabletQuery = window.matchMedia(`(min-width: ${BREAKPOINTS.tablet}px)`);
    const desktopQuery = window.matchMedia(`(min-width: ${BREAKPOINTS.desktop}px)`);

    const update = () => {
      setBreakpoint(getBreakpoint());
    };

    update();

    tabletQuery.addEventListener('change', update);

    desktopQuery.addEventListener('change', update);

    return () => {
      tabletQuery.removeEventListener('change', update);

      desktopQuery.removeEventListener('change', update);
    };
  }, []);

  return breakpoint;
}
