import { getAccessToken, setAuthToken } from './auth-store';

export function setApiAccessToken(token: string | null) {
  setAuthToken(token);
}

export async function apiFetch<T>(
  path: string,
  init: RequestInit = {},
): Promise<T> {
  const headers = new Headers(init.headers);

  // FormData-ஆக இருந்தால் Content-Type-ஐ நாம் அமைக்கக் கூடாது
  if (!(init.body instanceof FormData)) {
    headers.set('Content-Type', 'application/json');
  }

  const token = getAccessToken();
  if (token) headers.set('Authorization', `Bearer ${token}`);

  const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

  const res = await fetch(`${baseUrl}/api/v1${path}`, {
    ...init,
    headers,
  });

  if (!res.ok) {
    const error = await res
      .json()
      .catch(() => ({ message: 'Request failed' }));
    throw new Error(error.message || 'API Error');
  }
  return res.json();
}

export const api = {
  get: <T>(path: string) => apiFetch<T>(path, { method: 'GET' }),
  post: <T>(path: string, data?: unknown) =>
    apiFetch<T>(path, {
      method: 'POST',
      body:
        data instanceof FormData
          ? data
          : data
            ? JSON.stringify(data)
            : undefined,
    }),
  patch: <T>(path: string, data?: unknown) =>
    apiFetch<T>(path, {
      method: 'PATCH',
      body:
        data instanceof FormData
          ? data
          : data
            ? JSON.stringify(data)
            : undefined,
    }),
  delete: <T>(path: string) => apiFetch<T>(path, { method: 'DELETE' }),
};
