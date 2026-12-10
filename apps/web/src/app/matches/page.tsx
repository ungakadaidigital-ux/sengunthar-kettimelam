'use client';
import { useState } from 'react';
import { api } from '@/lib/api';

export default function MatchesPage() {
  const [profiles, setProfiles] = useState<any[]>([]);
  const [search, setSearch] = useState({ location: '' });
  const [isLoading, setIsLoading] = useState(false);

  async function handleSearch() {
    setIsLoading(true);
    try {
      const res = await api.get<any>(`/profiles/search?location=${search.location}`);
      setProfiles(res.items);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }

  async function sendInterest(receiverId: string) {
    try {
      await api.post('/interests', { receiverId });
      alert('Interest sent successfully!');
    } catch (err: any) {
      alert(err.message);
    }
  }

  return (
    <div style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 className="page-title">Find Your Match</h1>
      
      {/* Search Filter */}
      <div className="sg-card" style={{ padding: '24px', marginBottom: '40px', display: 'flex', gap: '16px', alignItems: 'flex-end', flexWrap: 'wrap' }}>
        <div className="sg-form-group" style={{ flex: '1 1 300px', marginBottom: 0 }}>
          <label className="sg-label">Location</label>
          <input className="sg-input" placeholder="e.g. Chennai, Coimbatore" value={search.location} onChange={e => setSearch({...search, location: e.target.value})} />
        </div>
        <button className="sg-btn sg-btn--secondary" style={{ height: '46px' }} onClick={handleSearch} disabled={isLoading}>
          {isLoading ? 'Searching...' : 'Search'}
        </button>
      </div>

      {/* Profile Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px' }}>
        {profiles.map(p => (
          <div key={p.id} className="sg-card">
            <div style={{ height: '220px', background: '#F0EBE8', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#C9B8AE' }}>
              [ Profile Photo ]
            </div>
            <div className="sg-card-body">
              <h2 style={{ fontSize: '20px', fontWeight: 'bold', color: 'var(--text)', margin: '0 0 8px 0' }}>{p.fullName}</h2>
              <p style={{ fontSize: '14px', color: 'var(--text-muted)', margin: '0 0 16px 0' }}>{p.occupation || 'Not specified'} | {p.workLocation || 'Location N/A'}</p>
              
              <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
                <span style={{ background: '#F0EBE8', padding: '4px 10px', borderRadius: '20px', fontSize: '12px', color: 'var(--text-muted)' }}>{p.heightCm} cm</span>
                <span style={{ background: '#F0EBE8', padding: '4px 10px', borderRadius: '20px', fontSize: '12px', color: 'var(--text-muted)' }}>{p.maritalStatus}</span>
              </div>

              <button className="sg-btn sg-btn--primary" style={{ width: '100%' }} onClick={() => sendInterest(p.userId)}>
                Send Interest
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
