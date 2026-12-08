'use client';

import { useEffect, useState } from 'react';
import { Card, CardBody, Button } from '@kettimelam/ui';
import { api } from '@/lib/api';

export default function VerificationsPage() {
  const [profiles, setProfiles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Build-ன் போது அல்ல, Browser-ல் லோட் ஆகும்போது மட்டும் இயங்கும்
    api.get('/verifications')
      .then((data) => setProfiles(data as any[]))
      .catch(() => console.error('Failed to load'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading verifications...</p>;

  return (
    <div>
      <h1 style={{ fontSize: '24px', marginBottom: '24px' }}>Profile Verifications</h1>
      {profiles.length === 0 ? (
        <Card><CardBody>No pending verifications.</CardBody></Card>
      ) : (
        profiles.map((p) => (
          <Card key={p.id} style={{ marginBottom: '16px' }}>
            <CardBody style={{ display: 'flex', justifyContent: 'space-between' }}>
              <div>
                <p style={{ fontWeight: 'bold', margin: 0 }}>{p.fullName}</p>
                <p style={{ fontSize: '14px', color: '#666', margin: 0 }}>ID: {p.idNumber}</p>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <Button>Approve</Button>
                <Button variant="danger">Reject</Button>
              </div>
            </CardBody>
          </Card>
        ))
      )}
    </div>
  );
}
