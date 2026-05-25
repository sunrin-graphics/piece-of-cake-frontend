import { apiFetch } from '@/api/client';
import { type GuestbookEntry, guestbookEntriesResponseSchema } from '@/api/guestbook/schema';

export async function fetchGuestbookEntries(): Promise<GuestbookEntry[]> {
  const response = await apiFetch('/guestbook');
  const json: unknown = await response.json();

  return guestbookEntriesResponseSchema.parse(json);
}
