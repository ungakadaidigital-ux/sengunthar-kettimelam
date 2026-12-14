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
      
      {/* தலைப்பு தமிழில் மாற்றப்பட்டுள்ளது */}
      <h1 className="page-title" style={{ fontSize: '28px', color: '#7B1E3A', marginBottom: '24px' }}>
        வரன் தேடல்
      </h1>
      
      {/* Search Filters - தமிழில் */}
      <div className="sg-card" style={{ padding: '24px', marginBottom: '40px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', background: '#fff', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
        
        <div className="sg-form-group">
          <label className="sg-label" style={{ fontWeight: 'bold', marginBottom: '8px', display: 'block' }}>இருப்பிடம்</label>
          <input className="sg-input" placeholder="உ.ம். சென்னை" value={search.location} onChange={e => setSearch({...search, location: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc' }} />
        </div>
        
        <div className="sg-form-group">
          <label className="sg-label" style={{ fontWeight: 'bold', marginBottom: '8px', display: 'block' }}>படிப்பு</label>
          <input className="sg-input" placeholder="உ.ம். B.E, MBA" value={search.education} onChange={e => setSearch({...search, education: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc' }} />
        </div>
        
        <div className="sg-form-group">
          <label className="sg-label" style={{ fontWeight: 'bold', marginBottom: '8px', display: 'block' }}>தொழில்</label>
          <input className="sg-input" placeholder="உ.ம். பொறியாளர்" value={search.occupation} onChange={e => setSearch({...search, occupation: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc' }} />
        </div>
        
        <div className="sg-form-group">
          <label className="sg-label" style={{ fontWeight: 'bold', marginBottom: '8px', display: 'block' }}>வயது வரம்பு</label>
          <div style={{ display: 'flex', gap: '8px' }}>
            <input className="sg-input" type="number" placeholder="குறைவு" value={search.ageMin} onChange={e => setSearch({...search, ageMin: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc' }} />
            <input className="sg-input" type="number" placeholder="அதிகம்" value={search.ageMax} onChange={e => setSearch({...search, ageMax: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc' }} />
          </div>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'flex-end' }}>
          <button className="sg-btn sg-btn--secondary" style={{ width: '100%', height: '46px', background: '#7B1E3A', color: '#fff', borderRadius: '6px', fontWeight: 'bold', border: 'none', cursor: 'pointer' }} onClick={handleSearch} disabled={isLoading}>
            {isLoading ? 'தேடுகிறது...' : 'தேடு'}
          </button>
        </div>
      </div>

      {/* Profile Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px' }}>
        {profiles.length === 0 ? (
          <p style={{ color: '#6B5B52', gridColumn: '1 / -1', textAlign: 'center', padding: '40px' }}>
            தேடலுக்கான முடிவுகள் இல்லை. மேலே உள்ள விவரங்களை மாற்றி மீண்டும் தேடுங்கள்.
          </p>
        ) : (
          profiles.map(p => (
            <div key={p.id} className="sg-card" style={{ background: '#fff', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
              <div style={{ height: '220px', background: '#F0EBE8', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#C9B8AE' }}>
                {p.photos?.[0] ? <img src={p.photos[0].url} alt={p.fullName} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : '[ புகைப்படம் இல்லை ]'}
              </div>
              <div className="sg-card-body" style={{ padding: '20px' }}>
                <h2 style={{ fontSize: '20px', fontWeight: 'bold', color: '#7B1E3A', margin: '0 0 8px 0' }}>{p.fullName}</h2>
                <p style={{ fontSize: '14px', color: '#6B5B52', margin: '0 0 16px 0' }}>
                  {p.occupation || 'குறிப்பிடப்படவில்லை'} | {p.workLocation || 'குறிப்பிடப்படவில்லை'}
                </p>
                
                {/* விவரம் காண்க பட்டன் */}
                <Link href={`/matches/${p.id}`} style={{ width: '100%', display: 'block', textAlign: 'center', textDecoration: 'none', background: '#7B1E3A', color: '#fff', padding: '10px', borderRadius: '6px', fontWeight: 'bold' }}>
                  விவரம் காண்க
                </Link>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
