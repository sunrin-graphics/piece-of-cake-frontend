import 'lenis/dist/lenis.css';

import { QueryClientProvider } from '@tanstack/react-query';
import { ReactLenis } from 'lenis/react';
import { useLocation } from 'react-router';
import { queryClient } from '@/api/queryClient';
import { Header } from '@/components/sections/Header';
import { shouldShowHeader } from '@/components/sections/Header/routes';
import { shouldPreventLenisScroll } from '@/constants/scroll';
import { ExhibitionProvider } from '@/contexts/ExhibitionContext';
import { AnimatedOutlet } from '@/layouts/AnimatedOutlet';

function RootLayoutContent() {
  const { pathname } = useLocation();
  const showHeader = shouldShowHeader(pathname);

  return (
    <>
      {showHeader && <Header />}
      <AnimatedOutlet />
    </>
  );
}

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
          <RootLayoutContent />
        </ReactLenis>
      </ExhibitionProvider>
    </QueryClientProvider>
  );
}
