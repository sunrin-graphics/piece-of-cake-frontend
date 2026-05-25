import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router';
import { RootLayout } from '@/layouts/RootLayout';
import { ArtworksPage } from '@/pages/Artworks';
import { GraduatesPage } from '@/pages/Graduates';
import { GuestbookPage } from '@/pages/Guestbook';
import { HomePage } from '@/pages/Home';
import { InviteViewPage } from '@/pages/invite/[id]';
import { InviteCreatePage } from '@/pages/invite/create';
import { WorkDetailPage } from '@/pages/WorkDetail';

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
        index: true, Component: HomePage,
      },
      {
        path: 'artworks', Component: ArtworksPage,
      },
      {
        path: 'works/:id', Component: WorkDetailPage,
      },
      {
        path: 'graduates', Component: GraduatesPage,
      },
      {
        path: 'members', Component: GraduatesPage,
      },
      {
        path: 'guestbook', Component: GuestbookPage,
      },
      {
        path: 'invite', Component: InviteCreatePage,
      },
      {
        path: 'invite/:code', Component: InviteViewPage,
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
