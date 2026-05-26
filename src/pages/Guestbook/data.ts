export type GuestbookEntry = {
  id: string;
  nickname: string;
  content: string;
  createdAt: string;
};

export const guestbookEntries: GuestbookEntry[] = [
  {
    id: 'd4e5f6a7-b8c9-0123-defg-456789012345',
    nickname: '방문자',
    content: '멋진 전시회였습니다!',
    createdAt: '2026-05-24T12:00:00.000Z',
  },
];

export function formatEntryNumber(index: number) {
  return String(index + 1).padStart(3, '0');
}

export function formatSummaryCount(value: number) {
  return value.toLocaleString('en-US');
}

export function countWords(entries: GuestbookEntry[]) {
  return entries.reduce((total, entry) => {
    const words = entry.content.trim().split(/\s+/)
      .filter(Boolean);

    return total + (words.length > 0 ? words.length : 0);
  }, 0);
}

export function countCharacters(entries: GuestbookEntry[]) {
  return entries.reduce((total, entry) => total + entry.content.length, 0);
}
