import { apiFetch } from '@/api/client';
import { type GraduateListItem, graduatesResponseSchema } from '@/api/graduates/schema';

export async function fetchGraduates(): Promise<GraduateListItem[]> {
  const response = await apiFetch('/graduates');
  const json: unknown = await response.json();

  return graduatesResponseSchema.parse(json);
}
