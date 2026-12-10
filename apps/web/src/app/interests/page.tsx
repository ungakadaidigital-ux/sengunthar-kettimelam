'use client';
import { useEffect, useState } from 'react';
import { api } from '@/lib/api';

export default function InterestsPage() {
  const [received, setReceived] = useState<any[]>([]);
  const [sent, setSent] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadData = async () => {
    try {
      const res = await api.get<{ received: any[]; sent: any[] }>('/interests/my');
      setReceived(res.received);
      setSent(res.sent);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => { loadData(); }, []);

  async function handleRespond(interestId: string, status: 'ACCEPTED' | 'DECLINED') {
    try {
      await api.patch(`/interests/${interestId}`, { status });
      loadData();
    } catch (err: any) {
      alert(err.message);
    }
  }

  if (isLoading) return <p style={{ textAlign: 'center', marginTop: '40px' }}>Loading interests...</p>;

  return (
    <div style={{ padding: '24px', maxWidth: '1000px', margin: '0 auto' }}>
      <h1 className="page-title">My Interests</h1>
      
      <h2 style={{ fontSize: '20px', color: 'var(--primary)', marginBottom: '16px' }}>Received Requests</h2>
      {received.length === 0 ? (
        <div className="sg-card" style={{ marginBottom: '40px' }}><div className="sg-card-body">No pending requests.</div></div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px', marginBottom: '40px' }}>
          {received.map(i => (
            <div key={i.id} className="sg-card">
              <div className="sg-card-body">
                <h3 style={{ margin: '0 0 8px 0', color: 'var(--text)' }}>{i.sender.profile?.fullName || 'Unknown'}</h3>
                <p style={{ fontSize: '14px', color: 'var(--text-muted)', margin: '0 0 16px 0' }}>{i.sender.profile?.occupation} | {i.sender.profile?.workLocation}</p>
                
                {i.status === 'PENDING' && (
                  <div style={{ display: 'flex', gap: '12px' }}>
                    <button className="sg-btn sg-btn--primary" style={{ flex: 1, padding: '8px' }} onClick={() => handleRespond(i.id, 'ACCEPTED')}>Accept</button>
                    <button className="sg-btn sg-btn--outline" style={{ flex: 1, padding: '8px' }} onClick={() => handleRespond(i.id, 'DECLINED')}>Decline</button>
                  </div>
                )}
                {i.status !== 'PENDING' && <span style={{ fontWeight: 'bold', color: 'var(--primary)' }}>{i.status}</span>}
              </div>
            </div>
          ))}
        </div>
      )}

      <h2 style={{ fontSize: '20px', color: 'var(--primary)', marginBottom: '16px' }}>Sent Requests</h2>
      {sent.length === 0 ? (
        <div className="sg-card"><div className="sg-card-body">You haven't sent any interests yet.</div></div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
          {sent.map(i => (
            <div key={i.id} className="sg-card">
              <div className="sg-card-body">
                <h3 style={{ margin: '0 0 8px 0', color: 'var(--text)' }}>Sent to: {i.sender?.profile?.fullName || 'User'}</h3>
                <span style={{ fontWeight: 'bold', color: 'var(--primary)' }}>{i.status}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
