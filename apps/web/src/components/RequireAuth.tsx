'use client';

import { useEffect, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/use-auth';

export function RequireAuth({ children }: { children: ReactNode }) {
  const router = useRouter();
  const { isReady, isAuthenticated } = useAuth();

  useEffect(() => {
    if (isReady && !isAuthenticated) {
      router.replace('/login');
    }
  }, [isReady, isAuthenticated, router]);

  if (!isReady) {
    return (
      <p style={{ textAlign: 'center', marginTop: '40px', color: '#7B1E3A' }}>
        சரிபார்க்கிறது...
      </p>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return <>{children}</>;
}
