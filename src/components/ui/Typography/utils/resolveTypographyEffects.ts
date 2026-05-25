import type { CSSProperties } from 'react';

export function resolveTypographyEffects(options: {
  color?: string;
  whiteSpace?: CSSProperties['whiteSpace'];
  blendMode?: CSSProperties['mixBlendMode'];
}): CSSProperties {
  return {
    ...options.color ? { color: options.color } : {},
    ...options.whiteSpace ? { whiteSpace: options.whiteSpace } : {},
    ...options.blendMode ? { mixBlendMode: options.blendMode } : {},
  };
}
