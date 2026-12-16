const STORAGE_KEY = 'sk_access_token';

let token: string | null = null;
let hydrated = false;
const listeners = new Set<() => void>();

function isTokenExpired(value: string): boolean {
  try {
    const parts = value.split('.');
    if (parts.length !== 3) return true;
    const payload = JSON.parse(
      atob(parts[1].replace(/-/g, '+').replace(/_/g, '/')),
    );
    if (typeof payload.exp !== 'number') return false;
    // 30-வினாடி buffer
    return payload.exp * 1000 <= Date.now() + 30_000;
  } catch {
    return true;
  }
}

function readStorage(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    const stored = window.sessionStorage.getItem(STORAGE_KEY);
    if (!stored) return null;
    if (isTokenExpired(stored)) {
      window.sessionStorage.removeItem(STORAGE_KEY);
      return null;
    }
    return stored;
  } catch {
    return null;
  }
}

function writeStorage(value: string | null): void {
  if (typeof window === 'undefined') return;
  try {
    if (value) {
      window.sessionStorage.setItem(STORAGE_KEY, value);
    } else {
      window.sessionStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // Storage unavailable (private mode) — ignore.
  }
}

export function getAccessToken(): string | null {
  if (!hydrated) {
    token = readStorage();
    hydrated = true;
  }
  if (token && isTokenExpired(token)) {
    token = null;
    writeStorage(null);
  }
  return token;
}

export function setAuthToken(next: string | null): void {
  token = next;
  hydrated = true;
  writeStorage(next);
  listeners.forEach((listener) => listener());
}

export function subscribeAuth(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
