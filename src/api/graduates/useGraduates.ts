import { useQuery } from '@tanstack/react-query';
import { fetchGraduates } from '@/api/graduates/fetchGraduates';

export const graduatesQueryKey = ['graduates'] as const;

export function useGraduates() {
  return useQuery({
    queryKey: graduatesQueryKey,
    queryFn: fetchGraduates,
  });
}
