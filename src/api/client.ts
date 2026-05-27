function getApiBaseUrl() {
  const baseUrl = import.meta.env.VITE_API_URL;

  if (!baseUrl) {
    throw new Error('VITE_API_URL is not defined');
  }

  return baseUrl.replace(/\/$/, '');
}

export function getApiUrl(path: string) {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;

  return `${getApiBaseUrl()}${normalizedPath}`;
}

export function resolveAssetUrl(url: string) {
  if (url.startsWith('http://') || url.startsWith('https://')) {
    return url;
  }

  const normalizedPath = url.startsWith('/') ? url : `/${url}`;

  return `${getApiBaseUrl()}${normalizedPath}`;
}

export async function apiFetch(path: string, init?: RequestInit) {
  const response = await fetch(getApiUrl(path), {
    cache: 'no-store',
    ...init,
  });

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status} ${response.statusText}`);
  }

  return response;
}
