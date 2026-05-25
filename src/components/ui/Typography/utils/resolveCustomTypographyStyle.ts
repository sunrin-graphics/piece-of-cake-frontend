import type { CSSProperties } from 'react';
import { fontFamily } from '@/styles/fonts.css.ts';

export type TypographyFontFamily = 'sans' | 'display';

function resolveFontSize(value: number | string) {
  return typeof value === 'number' ? `${value}px` : value;
}

function resolveLetterSpacing(value: number | string) {
  return typeof value === 'number' ? `${value}px` : value;
}

export function resolveCustomTypographyStyle(options: {
  font?: TypographyFontFamily;
  weight?: number;
  size?: number | string;
  lineHeight?: number | string;
  letterSpacing?: number | string;
}): CSSProperties {
  const style: CSSProperties = {};

  if (options.font != null) {
    style.fontFamily = options.font === 'sans' ? fontFamily.sans : fontFamily.display;
  }

  if (options.weight != null) {
    style.fontWeight = options.weight;
  }

  if (options.size != null) {
    style.fontSize = resolveFontSize(options.size);
  }

  if (options.lineHeight != null) {
    style.lineHeight = options.lineHeight;
  }

  if (options.letterSpacing != null) {
    style.letterSpacing = resolveLetterSpacing(options.letterSpacing);
  }

  return style;
}
