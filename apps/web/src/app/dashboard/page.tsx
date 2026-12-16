'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/use-auth';

export default function DashboardPage() {
  const router = useRouter();
  const { isReady, isAuthenticated } = useAuth();

  useEffect(() => {
    if (!isReady) return;
    router.replace(isAuthenticated ? '/profile' : '/login');
  }, [isReady, isAuthenticated, router]);

  return (
    <p
      style={{
        textAlign: 'center',
        marginTop: '40px',
        color: '#7B1E3A',
      }}
    >
      திருப்புகிறது...
    </p>
  );
}
