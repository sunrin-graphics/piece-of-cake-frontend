import { resolveAssetUrl } from '@/api/client';
import type { Work } from '@/api/works/schema';

export type PreviewType = 'image' | 'document' | null;

export type ArtworkListItem = {
  id: string;
  name: string;
  ingredients: string;
  designers: string;
  previewUrl: string;
  previewType: PreviewType;
};

export function mapWorkToListItem(work: Work): ArtworkListItem {
  const primaryMedia = [...work.media].sort((a, b) => a.order - b.order)[0];
  const sourceType = primaryMedia?.type ?? work.thumbnail?.type ?? null;
  const sourceUrl = primaryMedia?.url ?? work.thumbnail?.url ?? null;

  return {
    id: work.id,
    name: work.title,
    ingredients: work.keywords,
    designers: work.graduates.map(({ graduate }) => graduate.name).join(', '),
    previewUrl: sourceUrl ? resolveAssetUrl(sourceUrl) : '',
    previewType: sourceUrl == null ? null : sourceType === 'IMAGE' ? 'image' : 'document',
  };
}

export function mapWorksToListItems(works: Work[]): ArtworkListItem[] {
  return works.map(mapWorkToListItem);
}
