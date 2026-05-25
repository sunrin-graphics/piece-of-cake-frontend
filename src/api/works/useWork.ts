import { useQuery } from '@tanstack/react-query';
import { fetchWork } from '@/api/works/fetchWork';

export function useWork(id: string) {
  return useQuery({
    queryKey: ['works', id],
    queryFn: () => fetchWork(id),
  });
}
