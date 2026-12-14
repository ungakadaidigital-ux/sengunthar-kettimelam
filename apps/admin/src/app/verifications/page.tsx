'use client';
import { useEffect, useState } from 'react';
import { Card, CardBody, Button } from '@kettimelam/ui';
import { api } from '@/lib/api';

export default function VerificationsPage() {
  const [profiles, setProfiles] = useState<any[]>([]);

  const loadData = () => {
    api.get<any>('/admin/verifications').then(res => setProfiles(res));
  };

  useEffect(() => { loadData(); }, []);

  async function handleAction(id: string, status: 'VERIFIED' | 'REJECTED') {
    try {
      await api.post(`/admin/verifications/${id}/review`, { status });
      loadData();
    } catch (err) {
      alert('செயல் தோல்வியடைந்தது. மீண்டும் முயற்சிக்கவும்.');
    }
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '24px' }}>
      
      {/* தமிழில் தலைப்பு */}
      <h1 style={{ fontSize: '28px', color: '#7B1E3A', fontWeight: 'bold', marginBottom: '24px' }}>
        நிலுவையில் உள்ள சரிபார்ப்புகள்
      </h1>
      
      {profiles.length === 0 ? (
        <Card style={{ background: '#fff', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
          <CardBody style={{ padding: '40px', textAlign: 'center', color: '#6B5B52', fontSize: '16px' }}>
            நிலுவையில் உள்ள கோரிக்கைகள் எதுவும் இல்லை.
          </CardBody>
        </Card>
      ) : (
        profiles.map(p => (
          <Card key={p.id} style={{ marginBottom: '16px', background: '#fff', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
            <CardBody style={{ padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
              
              <div>
                <p style={{ fontWeight: 'bold', fontSize: '18px', color: '#7B1E3A', margin: '0 0 6px 0' }}>
                  {p.profile?.fullName || 'பெயர் கிடைக்கவில்லை'}
                </p>
                <p style={{ fontSize: '14px', color: '#6B5B52', margin: 0 }}>
                  அடையாள எண்: <strong>{p.idNumber}</strong> ({p.idType})
                </p>
              </div>

              {/* அனுமதி மற்றும் நிராகரி பட்டன்கள் */}
              <div style={{ display: 'flex', gap: '12px' }}>
                <button 
                  onClick={() => handleAction(p.id, 'VERIFIED')}
                  style={{ background: '#16A34A', color: '#fff', padding: '10px 20px', borderRadius: '6px', fontWeight: 'bold', border: 'none', cursor: 'pointer', transition: '0.2s' }}
                >
                  அனுமதி
                </button>
                
                <button 
                  onClick={() => handleAction(p.id, 'REJECTED')}
                  style={{ background: '#DC2626', color: '#fff', padding: '10px 20px', borderRadius: '6px', fontWeight: 'bold', border: 'none', cursor: 'pointer', transition: '0.2s' }}
                >
                  நிராகரி
                </button>
              </div>

            </CardBody>
          </Card>
        ))
      )}
    </div>
  );
}
