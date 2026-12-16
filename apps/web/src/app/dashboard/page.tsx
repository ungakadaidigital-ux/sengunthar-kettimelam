'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { RequireAuth } from '@/components/RequireAuth';

export default function DashboardPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/profile');
  }, [router]);

  return (
    <RequireAuth>
      <p
        style={{
          textAlign: 'center',
          marginTop: '40px',
          color: '#7B1E3A',
        }}
      >
        சுயவிவரத்திற்குத் திருப்புகிறது...
      </p>
    </RequireAuth>
  );
}
