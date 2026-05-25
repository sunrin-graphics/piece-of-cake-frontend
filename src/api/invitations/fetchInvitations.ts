import { apiFetch } from '@/api/client';
import {
  type CreateInvitationDto,
  type InvitationResponse,
  invitationResponseSchema,
} from './schema';

export async function createInvitation(dto: CreateInvitationDto): Promise<InvitationResponse> {
  const response = await apiFetch('/invitations', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dto),
  });
  const json: unknown = await response.json();

  return invitationResponseSchema.parse(json);
}

export async function fetchInvitation(id: string): Promise<InvitationResponse> {
  const response = await apiFetch(`/invitations/${id}`);
  const json: unknown = await response.json();

  return invitationResponseSchema.parse(json);
}
