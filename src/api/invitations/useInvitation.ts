import { useQuery } from '@tanstack/react-query';
import { fetchInvitation } from './fetchInvitations';

export const invitationQueryKey = (id: string) => ['invitation', id] as const;

export function useInvitation(id: string | undefined) {
  return useQuery({
    queryKey: invitationQueryKey(id!),
    queryFn: () => fetchInvitation(id!),
    enabled: !!id,
  });
}
