let adminToken: string | null = null;

export function setAdminToken(token: string | null) {
  adminToken = token;
}

export async function apiFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  headers.set('Content-Type', 'application/json');
  
  if (adminToken) {
    headers.set('Authorization', `Bearer ${adminToken}`);
  }

  const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
  
  const res = await fetch(`${baseUrl}/api/v1/admin${path}`, {
    ...init,
    headers,
    cache: 'no-store',
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: 'Admin API Error' }));
    throw new Error(error.message || 'Admin API Error');
  }
  
  // 204 No Content வந்தால் body இருக்காது, அதனால் அதைத் தவிர்க்கவும்
  if (res.status === 204) return {} as T;

  return res.json();
}

export const api = {
  get: <T>(path: string) => apiFetch<T>(path, { method: 'GET' }),
  
  post: <T>(path: string, data?: unknown) => 
    apiFetch<T>(path, { 
      method: 'POST', 
      body: data ? JSON.stringify(data) : undefined 
    }),
    
  patch: <T>(path: string, data?: unknown) => 
    apiFetch<T>(path, { 
      method: 'PATCH', 
      body: data ? JSON.stringify(data) : undefined 
    }),
    
  delete: <T>(path: string) => 
    apiFetch<T>(path, { method: 'DELETE' }),
};
