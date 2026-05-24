import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router';
import { RootLayout } from '@/layouts/RootLayout';

import '@/styles/base.css.ts';
import '@/styles/reset.css.ts';

const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: () => <h1>Home</h1>,
      },
      {
        path: 'about',
        Component: () => <h1>About</h1>,
      },
    ],
  },
]);

createRoot(document.getElementById('root')!).render((
  <StrictMode>
    <RouterProvider
      useTransitions
      router={router}
    />
  </StrictMode>
));
