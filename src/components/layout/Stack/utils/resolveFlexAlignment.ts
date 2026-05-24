import type { CSSProperties } from 'react';
import type { FlexPosition } from '../types';

const flexAlignmentMap = {
  center: 'center',
  start: 'flex-start',
  end: 'flex-end',
  between: 'space-between',
  evenly: 'space-evenly',
  around: 'space-around',
} as const;

export function resolveJustify(value: FlexPosition): CSSProperties['justifyContent'] {
  return flexAlignmentMap[value];
}

export function resolveAlign(value: FlexPosition): CSSProperties {
  const mapped = flexAlignmentMap[value];

  if (value === 'between' || value === 'evenly' || value === 'around') {
    return {
      alignItems: 'flex-start',
      alignContent: mapped,
      flexWrap: 'wrap',
    };
  }

  return { alignItems: mapped };
}
