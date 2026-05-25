import { apiFetch } from '@/api/client';
import { type CreateGuestbookEntryBody, type CreateGuestbookEntryResponse, guestbookEntrySchema } from '@/api/guestbook/schema';

export async function createGuestbookEntry(body: CreateGuestbookEntryBody): Promise<CreateGuestbookEntryResponse> {
  const response = await apiFetch('/guestbook', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  const json: unknown = await response.json();

  return guestbookEntrySchema.parse(json);
}
