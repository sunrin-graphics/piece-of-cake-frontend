import type { CSSProperties } from 'react';

export function resolveTypographyEffects(options: {
  color?: string;
  textAlign?: CSSProperties['textAlign'];
  whiteSpace?: CSSProperties['whiteSpace'];
  nowrap?: boolean;
  truncate?: boolean;
  lineClamp?: number;
  blendMode?: CSSProperties['mixBlendMode'];
}): CSSProperties {
  const whiteSpace = options.whiteSpace ?? (options.nowrap || options.truncate ? 'nowrap' : undefined);

  return {
    ...options.color ? { color: options.color } : {},
    ...options.textAlign ? { textAlign: options.textAlign } : {},
    ...whiteSpace ? { whiteSpace } : {},
    ...options.blendMode ? { mixBlendMode: options.blendMode } : {},
    ...options.truncate ? {
      overflow: 'hidden',
      textOverflow: 'ellipsis',
    } : {},
    ...options.lineClamp ? {
      display: '-webkit-box',
      WebkitLineClamp: options.lineClamp,
      WebkitBoxOrient: 'vertical' as const,
      overflow: 'hidden',
    } : {},
  };
}
