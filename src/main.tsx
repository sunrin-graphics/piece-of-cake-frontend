import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router';
import { ExhibitionGuard } from '@/contexts/ExhibitionContext';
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

const basename = import.meta.env.BASE_URL.replace(/\/$/, '');
const WELCOME_INVITE_ID = '6dd8d171-a6d8-4f87-9af8-e4751fd9dc4b';

const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    children: [
      {
        index: true, Component: HomePage,
      },
      {
        path: 'artworks',
        element: (<ExhibitionGuard>
          <ArtworksPage />
        </ExhibitionGuard>),
      },
      {
        path: 'works/:id',
        element: (<ExhibitionGuard>
          <WorkDetailPage />
        </ExhibitionGuard>),
      },
      {
        path: 'graduates',
        element: (<ExhibitionGuard>
          <GraduatesPage />
        </ExhibitionGuard>),
      },
      {
        path: 'members',
        element: (<ExhibitionGuard>
          <GraduatesPage />
        </ExhibitionGuard>),
      },
      {
        path: 'guestbook',
        element: (<ExhibitionGuard>
          <GuestbookPage />
        </ExhibitionGuard>),
      },
      {
        path: 'welcome',
        element: <InviteViewPage inviteId={WELCOME_INVITE_ID} />,
      },
      {
        path: 'invite', Component: InviteCreatePage,
      },
      {
        path: 'invite/:id', Component: InviteViewPage,
      },
      {
        path: '*',
        element: (
          <Navigate
            replace
            to='/'
          />
        ),
      },
    ],
  },
], { basename });

createRoot(document.getElementById('root')!).render((
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
));
