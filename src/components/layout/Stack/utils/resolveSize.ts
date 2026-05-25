import type { CSSProperties } from 'react';

export function resolveSize(axis: 'width' | 'height',
  full: boolean | undefined): CSSProperties {
  if (full) {
    return axis === 'width' ? { width: '100%' } : { height: '100%' };
  }

  return axis === 'width' ? { width: 'fit-content' } : { height: 'fit-content' };
}
