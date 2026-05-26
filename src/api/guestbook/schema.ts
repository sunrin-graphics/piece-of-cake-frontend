import { z } from 'zod';

export const guestbookEntrySchema = z.object({
  id: z.string(),
  nickname: z.string(),
  content: z.string(),
  createdAt: z.string(),
});

export const guestbookEntriesResponseSchema = z.array(guestbookEntrySchema);

export const createGuestbookEntryBodySchema = z.object({
  nickname: z.string().max(49),
  content: z.string(),
});

export type GuestbookEntry = z.infer<typeof guestbookEntrySchema>;
export type CreateGuestbookEntryBody = z.infer<typeof createGuestbookEntryBodySchema>;
export type CreateGuestbookEntryResponse = GuestbookEntry;
