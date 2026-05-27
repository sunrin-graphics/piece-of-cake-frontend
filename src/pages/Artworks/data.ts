import { resolveAssetUrl } from '@/api/client';
import type { Work } from '@/api/works/schema';

export type PreviewType = 'image' | 'video' | 'pdf' | 'youtube' | 'embed' | 'document' | null;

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
  const mimeType = work.thumbnail?.mimeType ?? null;
  const sourceUrl = primaryMedia?.url ?? work.thumbnail?.url ?? null;

  function resolvePreviewType(): PreviewType {
    if (sourceUrl == null) return null;

    const t = sourceType?.toUpperCase() ?? '';

    if (t === 'IMAGE') return 'image';

    if (t === 'VIDEO') return 'video';

    if (t === 'PDF' || mimeType === 'application/pdf') return 'pdf';

    if (t === 'YOUTUBE') return 'youtube';

    if (t === 'EMBED') return 'embed';

    return 'document';
  }

  return {
    id: work.id,
    name: work.title,
    ingredients: work.keywords,
    designers: work.graduates.map(({ graduate }) => graduate.name).join(', '),
    previewUrl: sourceUrl ? resolveAssetUrl(sourceUrl) : '',
    previewType: resolvePreviewType(),
  };
}

export function mapWorksToListItems(works: Work[]): ArtworkListItem[] {
  return works.map(mapWorkToListItem);
}
