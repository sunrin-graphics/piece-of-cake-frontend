import * as s from './background.css';

import Cake01 from '@/assets/images/cake01.svg?react';
import Cake02 from '@/assets/images/cake02.svg?react';
import { VStack } from '@/components/layout/Stack';

export function ArtworksBackground() {
  return (
    <VStack
      fullWidth
      aria-hidden
      className={s.base}
    >
      <Cake01 />
      <Cake02 />
    </VStack>
  );
}
