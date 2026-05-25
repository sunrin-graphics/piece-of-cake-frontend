import { apiFetch } from '@/api/client';
import { type Work, worksResponseSchema } from '@/api/works/schema';

export async function fetchWorks(): Promise<Work[]> {
  const response = await apiFetch('/works');
  const json: unknown = await response.json();

  return worksResponseSchema.parse(json);
}
