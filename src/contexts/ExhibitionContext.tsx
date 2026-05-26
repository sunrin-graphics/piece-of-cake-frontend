import {
  createContext,
  type ReactNode,
  useContext,
  useMemo,
} from 'react';
import { Navigate } from 'react-router';
import { EXHIBITION_OPEN_DATE } from '@/constants/exhibition';

interface ExhibitionContextValue {
  isOpen: boolean;
}

const ExhibitionContext = createContext<ExhibitionContextValue>({ isOpen: false });

function checkIsOpen(): boolean {
  return Date.now() >= EXHIBITION_OPEN_DATE.getTime();
}

export function ExhibitionProvider({ children }: {
  children: ReactNode;
}) {
  const value = useMemo<ExhibitionContextValue>(() => ({ isOpen: checkIsOpen() }), []);

  return (
    <ExhibitionContext value={value}>
      {children}
    </ExhibitionContext>
  );
}

export function useExhibition() {
  return useContext(ExhibitionContext);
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
