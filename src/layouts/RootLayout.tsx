import 'lenis/dist/lenis.css';

import { QueryClientProvider } from '@tanstack/react-query';
import { ReactLenis } from 'lenis/react';
import { queryClient } from '@/api/queryClient';
import { AnimatedOutlet } from '@/layouts/AnimatedOutlet';

export function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <ReactLenis
        root
        options={{
          autoRaf: true,
          lerp: 0.08,
          smoothWheel: true,
        }}
      >
        <AnimatedOutlet />
      </ReactLenis>
    </QueryClientProvider>
  );
}
