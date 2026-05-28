import { type ReactNode, useMemo } from 'react';
import { Navigate } from 'react-router';
import { EXHIBITION_OPEN_DATE } from '@/constants/exhibition';
import { ExhibitionContext } from '@/contexts/exhibitionContextStore';
import { useExhibition } from '@/contexts/useExhibition';

function checkIsOpen(): boolean {
  return Date.now() >= EXHIBITION_OPEN_DATE.getTime();
}

export function ExhibitionProvider({ children }: {
  children: ReactNode;
}) {
  const value = useMemo(() => ({ isOpen: checkIsOpen() }), []);

  return (
    <ExhibitionContext value={value}>
      {children}
    </ExhibitionContext>
  );
}

export function ExhibitionGuard({ children }: {
  children: ReactNode;
}) {
  const { isOpen } = useExhibition();

  if (!isOpen) {
    return (
      <Navigate
        replace
        to='/'
      />
    );
  }

  return <>{children}</>;
}
