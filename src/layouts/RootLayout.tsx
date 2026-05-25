import 'lenis/dist/lenis.css';

import { QueryClientProvider } from '@tanstack/react-query';
import { ReactLenis } from 'lenis/react';
import { Outlet } from 'react-router';
import { queryClient } from '@/api/queryClient';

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
        <Outlet />
      </ReactLenis>
    </QueryClientProvider>
  );
}
