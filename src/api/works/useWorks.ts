import { useQuery } from '@tanstack/react-query';
import { fetchWorks } from '@/api/works/fetchWorks';

export const worksQueryKey = ['works'] as const;

export function useWorks() {
  return useQuery({
    queryKey: worksQueryKey,
    queryFn: fetchWorks,
  });
}
