'use client';
import { useEffect, useState } from 'react';
import { Card, CardBody, Button } from '@kettimelam/ui';
import { api } from '@/lib/api';

export default function VerificationsPage() {
  const [profiles, setProfiles] = useState<any[]>([]);

  useEffect(() => {
    // Mocking API call for now. Replace with api.get('/verifications') later
    // api.get('/verifications').then(setProfiles);
  }, []);

  return (
    <div>
      <h1 style={{ fontSize: '24px', marginBottom: '24px' }}>Profile Verifications</h1>
      {profiles.length === 0 ? (
        <Card><CardBody>No pending verifications.</CardBody></Card>
      ) : (
        profiles.map(p => (
          <Card key={p.id} style={{ marginBottom: '16px' }}>
            <CardBody style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <p style={{ fontWeight: 'bold', margin: 0 }}>{p.fullName}</p>
                <p style={{ fontSize: '14px', color: '#666', margin: 0 }}>ID: {p.idNumber}</p>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <Button size="sm">Approve</Button>
                <Button variant="danger" size="sm">Reject</Button>
              </div>
            </CardBody>
          </Card>
        ))
      )}
    </div>
  );
}
