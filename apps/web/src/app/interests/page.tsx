'use client';

import { useEffect, useState } from 'react';
import { Card, CardBody, Button, Badge } from '@kettimelam/ui';
import { api } from '@/lib/api';

interface InterestData {
  id: string;
  status: string;
  sender: {
    profile: {
      fullName: string;
      occupation: string;
      workLocation: string;
    };
  };
}

export default function InterestsPage() {
  const [received, setReceived] = useState<InterestData[]>([]);
  const [sent, setSent] = useState<InterestData[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadData = async () => {
    try {
      const res = await api.get<{ received: InterestData[]; sent: InterestData[] }>('/interests/my');
      setReceived(res.received);
      setSent(res.sent);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  async function handleRespond(interestId: string, status: 'ACCEPTED' | 'DECLINED') {
    try {
      await api.patch(`/interests/${interestId}`, { status });
      loadData(); // Refresh list
    } catch (err: any) {
      alert(err.message);
    }
  }

  if (isLoading) return <p className="p-8 text-center">Loading interests...</p>;

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <h1 className="text-2xl font-bold mb-6">My Interests</h1>
      
      <h2 className="text-lg font-semibold mb-3 text-primary">Received Requests</h2>
      {received.length === 0 ? (
        <Card className="mb-8"><CardBody>No pending requests.</CardBody></Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {received.map(i => (
            <Card key={i.id}>
              <CardBody className="flex flex-col gap-3">
                <h3 className="font-bold text-lg">{i.sender.profile?.fullName || 'Unknown'}</h3>
                <p className="text-sm text-gray-600">{i.sender.profile?.occupation} | {i.sender.profile?.workLocation}</p>
                <Badge variant={i.status === 'ACCEPTED' ? 'verified' : 'default'}>{i.status}</Badge>
                
                {i.status === 'PENDING' && (
                  <div className="flex gap-2 mt-2">
                    <Button size="sm" onClick={() => handleRespond(i.id, 'ACCEPTED')}>Accept</Button>
                    <Button size="sm" variant="danger" onClick={() => handleRespond(i.id, 'DECLINED')}>Decline</Button>
                  </div>
                )}
              </CardBody>
            </Card>
          ))}
        </div>
      )}

      <h2 className="text-lg font-semibold mb-3 text-primary">Sent Requests</h2>
      {sent.length === 0 ? (
        <Card><CardBody>You haven't sent any interests yet.</CardBody></Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {sent.map(i => (
            <Card key={i.id}>
              <CardBody>
                <h3 className="font-bold text-lg">Sent to: {i.sender?.profile?.fullName || 'User'}</h3>
                <Badge variant={i.status === 'ACCEPTED' ? 'verified' : 'default'}>{i.status}</Badge>
              </CardBody>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
