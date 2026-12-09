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
      alert('Action failed');
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Pending Verifications</h1>
      {profiles.length === 0 ? (
        <Card><CardBody>No pending requests.</CardBody></Card>
      ) : (
        profiles.map(p => (
          <Card key={p.id} className="mb-4">
            <CardBody className="flex justify-between items-center">
              <div>
                <p className="font-bold">{p.profile.fullName}</p>
                <p className="text-sm text-gray-500">ID: {p.idNumber}</p>
              </div>
              <div className="flex gap-2">
                <Button size="sm" onClick={() => handleAction(p.id, 'VERIFIED')}>Approve</Button>
                <Button size="sm" variant="danger" onClick={() => handleAction(p.id, 'REJECTED')}>Reject</Button>
              </div>
            </CardBody>
          </Card>
        ))
      )}
    </div>
  );
}
