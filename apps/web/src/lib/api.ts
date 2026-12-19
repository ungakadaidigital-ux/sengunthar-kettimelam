import { getAccessToken, setAuthToken } from './auth-store';

export function setApiAccessToken(token: string | null) {
  setAuthToken(token);
}

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

const PUBLIC_PATHS = ['/login', '/register', '/'];

export async function apiFetch<T>(
  path: string,
  init: RequestInit = {},
): Promise<T> {
  const headers = new Headers(init.headers);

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

  if (res.status === 401) {
    setAuthToken(null);
    if (typeof window !== 'undefined') {
      const current = window.location.pathname;
      const isPublic = PUBLIC_PATHS.some(
        (p) => current === p || current.startsWith(`${p}/`),
      );
      if (!isPublic) {
        window.location.href = '/login';
      }
    }
    throw new ApiError('Session expired. Please login again.', 401);
  }

  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: 'Request failed' }));
    throw new ApiError(error.message || 'API Error', res.status);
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
