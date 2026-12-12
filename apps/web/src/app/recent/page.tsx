'use client';
import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import Link from 'next/link';

export default function RecentlyViewedPage() {
  const [recent, setRecent] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    api.get('/activity/recent')
      .then((res: any) => setRecent(res.data))
      .catch(() => {})
      .finally(() => setIsLoading(false));
  }, []);

  if (isLoading) return <p style={{ textAlign: 'center', marginTop: '50px' }}>Loading...</p>;

  return (
    <div style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 className="page-title">Recently Viewed Profiles</h1>
      
      {recent.length === 0 ? (
        <div className="sg-card" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
          <p>You have not viewed any profiles yet.</p>
          <Link href="/matches" className="sg-btn sg-btn--primary" style={{ marginTop: '16px' }}>Find Matches</Link>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px' }}>
          {recent.map(item => (
            <div key={item.id} className="sg-card">
              <div style={{ height: '220px', background: '#F0EBE8', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#C9B8AE' }}>
                {item.profile.photos?.[0] ? (
                  <img src={item.profile.photos[0].url} alt={item.profile.fullName} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  '[ Profile Photo ]'
                )}
              </div>
              <div className="sg-card-body">
                <h2 style={{ fontSize: '20px', fontWeight: 'bold', color: 'var(--text)', margin: '0 0 8px 0' }}>{item.profile.fullName}</h2>
                <p style={{ fontSize: '14px', color: 'var(--text-muted)', margin: '0 0 16px 0' }}>{item.profile.occupation} | {item.profile.workLocation}</p>
                <Link href={`/matches/${item.profileId}`} className="sg-btn sg-btn--primary" style={{ width: '100%', display: 'block', textAlign: 'center', textDecoration: 'none' }}>
                  View Profile
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
