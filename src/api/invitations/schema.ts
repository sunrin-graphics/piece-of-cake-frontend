import { z } from 'zod';

export const createInvitationSchema = z.object({
  fromName: z.string(),
  toName: z.string(),
  password: z.string(),
});

export const invitationResponseSchema = z.object({
  id: z.string(),
  fromName: z.string(),
  toName: z.string(),
  createdAt: z.string(),
});

export type CreateInvitationDto = z.infer<typeof createInvitationSchema>;
export type InvitationResponse = z.infer<typeof invitationResponseSchema>;
