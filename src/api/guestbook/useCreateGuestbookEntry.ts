import { useMutation } from '@tanstack/react-query';
import { createGuestbookEntry } from '@/api/guestbook/createGuestbookEntry';

export function useCreateGuestbookEntry() {
  return useMutation({
    mutationFn: createGuestbookEntry,
  });
}
