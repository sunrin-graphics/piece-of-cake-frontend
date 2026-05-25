import type { CSSProperties } from 'react';

export function resolveRounded(value: number | string | undefined): CSSProperties {
  if (value == null) {
    return {};
  }

  return { borderRadius: typeof value === 'number' ? `${value}px` : value };
}
