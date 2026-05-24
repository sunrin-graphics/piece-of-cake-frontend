import { Stack } from '../base';
import type { HStackProps } from '../types';

export function HStack(props: HStackProps) {
  return (
    <Stack
      direction='horizontal'
      {...props}
    />
  );
}
