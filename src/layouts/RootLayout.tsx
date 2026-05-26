import 'lenis/dist/lenis.css';

import { QueryClientProvider } from '@tanstack/react-query';
import { ReactLenis } from 'lenis/react';
import { queryClient } from '@/api/queryClient';
import { shouldPreventLenisScroll } from '@/constants/scroll';
import { ExhibitionProvider } from '@/contexts/ExhibitionContext';
import { AnimatedOutlet } from '@/layouts/AnimatedOutlet';

export function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <ExhibitionProvider>
        <ReactLenis
          root
          options={{
            autoRaf: true,
            smoothWheel: true,
            prevent: shouldPreventLenisScroll,
          }}
        >
          <AnimatedOutlet />
        </ReactLenis>
      </ExhibitionProvider>
    </QueryClientProvider>
  );
}
