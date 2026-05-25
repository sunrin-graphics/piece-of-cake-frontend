import type { CSSProperties } from 'react';
import { colorVars } from '@/styles/theme/colors.css.ts';
import type { StackBackgroundValue } from '../types';

export function resolveBackground(value: StackBackgroundValue | undefined): CSSProperties {
  if (value == null) {
    return {};
  }

  if (typeof value === 'string') {
    return { backgroundColor: value };
  }

  if ('grayscale' in value) {
    return { backgroundColor: colorVars.grayscale[value.grayscale] };
  }

  return { backgroundColor: colorVars.brand[value.brand] };
}
