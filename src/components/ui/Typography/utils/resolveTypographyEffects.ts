import type { CSSProperties } from 'react';

export function resolveTypographyEffects(options: {
  color?: string;
  textAlign?: CSSProperties['textAlign'];
  whiteSpace?: CSSProperties['whiteSpace'];
  blendMode?: CSSProperties['mixBlendMode'];
}): CSSProperties {
  return {
    ...options.color ? { color: options.color } : {},
    ...options.textAlign ? { textAlign: options.textAlign } : {},
    ...options.whiteSpace ? { whiteSpace: options.whiteSpace } : {},
    ...options.blendMode ? { mixBlendMode: options.blendMode } : {},
  };
}
