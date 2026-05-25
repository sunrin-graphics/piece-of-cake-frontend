import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '@/api/queryClient';
import { AnimatedOutlet } from '@/layouts/AnimatedOutlet';

export function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <AnimatedOutlet />
    </QueryClientProvider>
  );
}
