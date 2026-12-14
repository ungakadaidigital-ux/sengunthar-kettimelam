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

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', background: '#FAF7F5', flexDirection: 'column', gap: '16px' }}>
      {/* ஸ்பின்னர் அனிமேஷன் */}
      <div style={{ 
        width: '40px', height: '40px', 
        border: '4px solid #E5D9D3', 
        borderTop: '4px solid #7B1E3A', 
        borderRadius: '50%', 
        animation: 'spin 1s linear infinite' 
      }}></div>
      <p style={{ color: '#7B1E3A', fontWeight: 'bold', fontSize: '16px' }}>நிர்வாகப் பகுதி ஏற்றப்படுகிறது...</p>
      
      {/* குளோபல் CSS-ல் ஸ்பின்னர் இல்லைனா இந்த ஸ்டைல் வேலை செய்யும் */}
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
