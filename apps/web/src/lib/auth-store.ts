const STORAGE_KEY = 'sk_access_token';

let token: string | null = null;
let hydrated = false;
const listeners = new Set<() => void>();

function readStorage(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.sessionStorage.getItem(STORAGE_KEY);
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
    // Storage may be unavailable (private mode); ignore.
  }
}

export function getAccessToken(): string | null {
  if (!hydrated) {
    token = readStorage();
    hydrated = true;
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
