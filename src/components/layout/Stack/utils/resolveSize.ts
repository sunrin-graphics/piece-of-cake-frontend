import type { CSSProperties } from 'react';

export function resolveSize(axis: 'width' | 'height',
  full: boolean | undefined): CSSProperties {
  if (full) {
    return axis === 'width' ? { width: '100dvw' } : { height: '100dvh' };
  }

  return axis === 'width' ? { width: 'fit-content' } : { height: 'fit-content' };
}
