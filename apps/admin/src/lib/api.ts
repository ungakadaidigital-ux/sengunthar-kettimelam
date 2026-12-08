let adminToken: string | null = null;

export function setAdminToken(token: string | null) {
  adminToken = token;
}

export async function apiFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  headers.set('Content-Type', 'application/json');
  if (adminToken) headers.set('Authorization', `Bearer ${adminToken}`);

  // Next.js Server-Side Build-ல் localhost வேலை செய்யாது. 
  // எனவே Environment Variable அல்லது Public URL பயன்படுத்த வேண்டும்.
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
  
  const res = await fetch(`${baseUrl}/api/v1/admin${path}`, {
    ...init,
    headers,
    cache: 'no-store', // Build-time caching-ஐ தடுக்கிறது
  });

  if (!res.ok) throw new Error('Admin API Error');
  return res.json();
}

export const api = {
  get: <T>(path: string) => apiFetch<T>(path, { method: 'GET' }),
  post: <T>(path: string, data: unknown) => apiFetch<T>(path, { method: 'POST', body: JSON.stringify(data) }),
};
