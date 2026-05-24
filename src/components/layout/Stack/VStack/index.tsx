import { Stack } from '../base';
import type { VStackProps } from '../types';

export function VStack(props: VStackProps) {
  return (
    <Stack
      direction='vertical'
      {...props}
    />
  );
}
