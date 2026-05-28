import { createContext } from 'react';

export interface ExhibitionContextValue {
  isOpen: boolean;
}

export const ExhibitionContext = createContext<ExhibitionContextValue>({ isOpen: false });
