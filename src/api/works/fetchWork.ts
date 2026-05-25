import { apiFetch } from '@/api/client';
import { type Work, workSchema } from '@/api/works/schema';

export async function fetchWork(id: string): Promise<Work> {
  const response = await apiFetch(`/works/${id}`);
  const json: unknown = await response.json();

  return workSchema.parse(json);
}
