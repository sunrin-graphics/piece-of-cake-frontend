import 'lenis/dist/lenis.css';

import { ReactLenis } from 'lenis/react';
import { Outlet } from 'react-router';

export function RootLayout() {
  return (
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
  );
}
