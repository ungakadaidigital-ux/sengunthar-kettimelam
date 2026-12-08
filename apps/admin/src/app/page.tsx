'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminPage() {
  const router = useRouter();

  useEffect(() => {
    // Client-side-ல் மட்டும் இயங்கும்
    const token = localStorage.getItem('adminToken');
    if (token) {
      router.push('/verifications');
    } else {
      router.push('/login');
    }
  }, [router]);

  return <p>Loading Admin...</p>;
}
