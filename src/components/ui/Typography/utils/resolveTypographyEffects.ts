import type { CSSProperties } from 'react';

export function resolveTypographyEffects(options: {
  color?: string;
  textAlign?: CSSProperties['textAlign'];
  whiteSpace?: CSSProperties['whiteSpace'];
  nowrap?: boolean;
  blendMode?: CSSProperties['mixBlendMode'];
}): CSSProperties {
  const whiteSpace = options.whiteSpace ?? (options.nowrap ? 'nowrap' : undefined);

  return {
    ...options.color ? { color: options.color } : {},
    ...options.textAlign ? { textAlign: options.textAlign } : {},
    ...whiteSpace ? { whiteSpace } : {},
    ...options.blendMode ? { mixBlendMode: options.blendMode } : {},
  };
}
