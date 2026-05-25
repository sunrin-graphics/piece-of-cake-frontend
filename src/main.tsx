import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router';
import { RootLayout } from '@/layouts/RootLayout';
import { AboutPage } from '@/pages/AboutPage';
import { ArtworksPage } from '@/pages/Artworks';
import { HomePage } from '@/pages/Home';

import '@/styles/base.css.ts';
import '@/styles/reset.css.ts';
import '@/styles/theme/colors.css.ts';
import '@/styles/theme/typography.css.ts';

const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: HomePage,
      },
      {
        path: 'artworks',
        Component: ArtworksPage,
      },
      {
        path: 'about',
        Component: AboutPage,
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
