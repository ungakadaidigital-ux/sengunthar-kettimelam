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
    <div>
      <h1 style={{ fontSize: '28px', fontWeight: 'bold', color: '#7B1E3A', marginBottom: '24px' }}>Find Your Match</h1>
      
      {/* Search Filter Bar */}
      <div style={{ background: 'white', padding: '20px', borderRadius: '12px', border: '1px solid #E5DDD7', display: 'flex', gap: '16px', alignItems: 'flex-end', marginBottom: '32px' }}>
        <div style={{ flex: 1 }}>
          <label style={{ fontSize: '13px', fontWeight: 'bold', display: 'block', marginBottom: '6px' }}>Location</label>
          <input 
            placeholder="e.g. Chennai, Coimbatore" 
            value={search.location} 
            onChange={e => setSearch({...search, location: e.target.value})}
            style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #E5DDD7' }}
          />
        </div>
        <button 
          onClick={handleSearch}
          style={{ background: '#C9A227', color: 'white', padding: '12px 24px', borderRadius: '8px', border: 'none', fontWeight: 'bold', cursor: 'pointer', height: '42px' }}
        >
          {isLoading ? 'Searching...' : 'Search'}
        </button>
      </div>

      {/* Profile Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
        {profiles.map(p => (
          <div key={p.id} style={{ background: 'white', borderRadius: '16px', overflow: 'hidden', border: '1px solid #E5DDD7', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
            {/* Profile Image Placeholder */}
            <div style={{ height: '200px', background: '#F0EBE8', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ color: '#C9B8AE', fontSize: '40px' }}>👤</span>
            </div>
            
            <div style={{ padding: '20px' }}>
              <h2 style={{ fontSize: '20px', fontWeight: 'bold', color: '#1F1410', margin: '0 0 4px 0' }}>{p.fullName}</h2>
              <p style={{ fontSize: '14px', color: '#6B5B52', margin: '0 0 12px 0' }}>{p.occupation || 'Not specified'} | {p.workLocation || 'Location N/A'}</p>
              
              <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
                <span style={{ background: '#F0EBE8', padding: '4px 8px', borderRadius: '4px', fontSize: '12px', color: '#6B5B52' }}>{p.heightCm} cm</span>
                <span style={{ background: '#F0EBE8', padding: '4px 8px', borderRadius: '4px', fontSize: '12px', color: '#6B5B52' }}>{p.maritalStatus}</span>
              </div>

              <button 
                onClick={() => sendInterest(p.userId)}
                style={{ width: '100%', background: '#7B1E3A', color: 'white', padding: '10px', borderRadius: '8px', border: 'none', fontWeight: 'bold', cursor: 'pointer' }}
              >
                Send Interest
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
