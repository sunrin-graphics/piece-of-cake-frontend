const HEADER_ROUTES = new Set([
  '/',
  '/artworks',
  '/graduates',
  '/members',
  '/guestbook',
]);

export function shouldShowHeader(pathname: string) {
  return HEADER_ROUTES.has(pathname);
}
