import type { CSSProperties } from 'react';
import type { SizeMode } from '../types';

export function resolveSize(axis: 'width' | 'height',
  mode: SizeMode | undefined): CSSProperties {
  if (mode === 'full') {
    return axis === 'width' ? { width: '100%' } : { height: '100%' };
  }

  if (mode === 'fit') {
    return axis === 'width' ? { width: 'fit-content' } : { height: 'fit-content' };
  }

  return {};
}
