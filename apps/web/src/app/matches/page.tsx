'use client';
import { useState } from 'react';
import { api } from '@/lib/api';
import Link from 'next/link';

export default function MatchesPage() {
  const [profiles, setProfiles] = useState<any[]>([]);
  const [search, setSearch] = useState({ location: '', education: '', occupation: '', ageMin: '', ageMax: '' });
  const [isLoading, setIsLoading] = useState(false);

  async function handleSearch() {
    setIsLoading(true);
    try {
      const params = new URLSearchParams();
      if (search.location) params.append('location', search.location);
      if (search.education) params.append('education', search.education);
      if (search.occupation) params.append('occupation', search.occupation);
      if (search.ageMin) params.append('ageMin', search.ageMin);
      if (search.ageMax) params.append('ageMax', search.ageMax);

      const res = await api.get<any>(`/profiles/search?${params.toString()}`);
      setProfiles(res.items);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 className="page-title">Find Your Match</h1>
      
      {/* Advanced Search Filters */}
      <div className="sg-card" style={{ padding: '24px', marginBottom: '40px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
        <div className="sg-form-group">
          <label className="sg-label">Location</label>
          <input className="sg-input" placeholder="e.g. Chennai" value={search.location} onChange={e => setSearch({...search, location: e.target.value})} />
        </div>
        <div className="sg-form-group">
          <label className="sg-label">Education</label>
          <input className="sg-input" placeholder="e.g. B.E, MBA" value={search.education} onChange={e => setSearch({...search, education: e.target.value})} />
        </div>
        <div className="sg-form-group">
          <label className="sg-label">Occupation</label>
          <input className="sg-input" placeholder="e.g. Engineer" value={search.occupation} onChange={e => setSearch({...search, occupation: e.target.value})} />
        </div>
        <div className="sg-form-group">
          <label className="sg-label">Age Range</label>
          <div style={{ display: 'flex', gap: '8px' }}>
            <input className="sg-input" type="number" placeholder="Min" value={search.ageMin} onChange={e => setSearch({...search, ageMin: e.target.value})} />
            <input className="sg-input" type="number" placeholder="Max" value={search.ageMax} onChange={e => setSearch({...search, ageMax: e.target.value})} />
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-end' }}>
          <button className="sg-btn sg-btn--secondary" style={{ width: '100%', height: '46px' }} onClick={handleSearch} disabled={isLoading}>
            {isLoading ? 'Searching...' : 'Search'}
          </button>
        </div>
      </div>

      {/* Profile Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px' }}>
        {profiles.map(p => (
          <div key={p.id} className="sg-card">
            <div style={{ height: '220px', background: '#F0EBE8', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#C9B8AE' }}>
              {p.photos?.[0] ? <img src={p.photos[0].url} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : '[ Profile Photo ]'}
            </div>
            <div className="sg-card-body">
              <h2 style={{ fontSize: '20px', fontWeight: 'bold', color: 'var(--text)', margin: '0 0 8px 0' }}>{p.fullName}</h2>
              <p style={{ fontSize: '14px', color: 'var(--text-muted)', margin: '0 0 16px 0' }}>{p.occupation || 'N/A'} | {p.workLocation || 'N/A'}</p>
              <Link href={`/matches/${p.id}`} className="sg-btn sg-btn--primary" style={{ width: '100%', display: 'block', textAlign: 'center', textDecoration: 'none' }}>
                View Profile
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
