import { useQuery } from '@tanstack/react-query';
import { fetchGuestbookEntries } from '@/api/guestbook/fetchGuestbookEntries';

export const guestbookQueryKey = ['guestbook'] as const;

export function useGuestbookEntries() {
  return useQuery({
    queryKey: guestbookQueryKey,
    queryFn: fetchGuestbookEntries,
    staleTime: 0,
  });
}
