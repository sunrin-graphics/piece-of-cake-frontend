import { resolveAssetUrl } from '@/api/client';
import type { Work } from '@/api/works/schema';

export type ArtworkListItem = {
  id: string;
  name: string;
  ingredients: string;
  designers: string;
  previewUrl: string;
};

export function mapWorkToListItem(work: Work): ArtworkListItem {
  const primaryMedia = [...work.media].sort((a, b) => a.order - b.order)[0];

  return {
    id: work.id,
    name: work.title,
    ingredients: work.keywords,
    designers: work.graduates.map(({ graduate }) => graduate.name).join(', '),
    previewUrl: resolveAssetUrl(primaryMedia?.url ?? work.thumbnail.url),
  };
}

export function mapWorksToListItems(works: Work[]): ArtworkListItem[] {
  return works.map(mapWorkToListItem);
}
