import { Stack } from '../base';
import type { DStackProps } from '../types';

const defaultDirection = {
  mobile: 'vertical',
  desktop: 'horizontal',
} as const;

export function DStack({ direction = defaultDirection, ...props }: DStackProps) {
  return (
    <Stack
      direction={direction}
      {...props}
    />
  );
}
