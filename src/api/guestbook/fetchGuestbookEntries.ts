import { apiFetch } from '@/api/client';
import { guestbookEntriesResponseSchema, type GuestbookEntry } from '@/api/guestbook/schema';

export async function fetchGuestbookEntries(): Promise<GuestbookEntry[]> {
  const response = await apiFetch('/guestbook');
  const json: unknown = await response.json();

  return guestbookEntriesResponseSchema.parse(json);
}
