import { useContext } from 'react';
import { ExhibitionContext } from '@/contexts/exhibitionContextStore';

export function useExhibition() {
  return useContext(ExhibitionContext);
}
