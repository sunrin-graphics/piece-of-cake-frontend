import type { CSSProperties } from 'react';
import type { PaddingValue } from '../types';

export function resolvePadding(value: PaddingValue | undefined): CSSProperties {
  if (value == null) {
    return {};
  }

  if (typeof value === 'number') {
    return { padding: `${value}px` };
  }

  if (Array.isArray(value)) {
    if (value.length === 1) {
      return { padding: `${value[0]}px` };
    }

    if (value.length === 2) {
      return { padding: `${value[0]}px ${value[1]}px` };
    }

    if (value.length === 4) {
      return { padding: `${value[0]}px ${value[1]}px ${value[2]}px ${value[3]}px` };
    }

    return {};
  }

  const style: CSSProperties = {};

  if (value.top != null) {
    style.paddingTop = `${value.top}px`;
  }

  if (value.right != null) {
    style.paddingRight = `${value.right}px`;
  }

  if (value.bottom != null) {
    style.paddingBottom = `${value.bottom}px`;
  }

  if (value.left != null) {
    style.paddingLeft = `${value.left}px`;
  }

  return style;
}
