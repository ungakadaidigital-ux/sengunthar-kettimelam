'use client';

import { useEffect, useState } from 'react';
import {
  getAccessToken,
  setAuthToken,
  subscribeAuth,
} from './auth-store';

export function useAuth() {
  const [isReady, setIsReady] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const sync = () => setIsAuthenticated(Boolean(getAccessToken()));
    sync();
    setIsReady(true);
    return subscribeAuth(sync);
  }, []);

  return {
    isReady,
    isAuthenticated,
    logout: () => setAuthToken(null),
  };
}
