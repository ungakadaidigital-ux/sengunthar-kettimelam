'use client';

import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { useRouter } from 'next/navigation';

export default function PreferencesPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    ageMin: 21, ageMax: 35, heightMinCm: 140, heightMaxCm: 190,
    education: '', occupation: '', location: '', maritalStatus: 'NEVER_MARRIED'
  });
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    api.get('/profiles/preferences').then((res: any) => {
      if (res) setForm({ ...form, ...res });
    }).catch(() => {});
  }, []);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setIsSaving(true);
    try {
      await api.patch('/profiles/preferences', form);
      alert('விருப்பங்கள் வெற்றிகரமாகச் சேமிக்கப்பட்டன!');
      router.push('/profile');
    } catch (err: any) {
      alert(err.message);
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div style={{ maxWidth: '600px', margin: '40px auto', padding: '0 24px' }}>
      
      {/* தலைப்பு தமிழில் */}
      <h1 className="page-title" style={{ fontSize: '28px', color: '#7B1E3A', marginBottom: '24px', fontWeight: 'bold' }}>
        துணை விருப்பங்கள்
      </h1>
      
      <div className="sg-card" style={{ background: '#fff', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
        <div className="sg-card-body" style={{ padding: '32px' }}>
          <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div className="sg-form-group">
                <label className="sg-label" style={{ fontWeight: 'bold', marginBottom: '8px', display: 'block' }}>குறைந்த வயது</label>
                <input className="sg-input" type="number" value={form.ageMin} onChange={e => setForm({...form, ageMin: Number(e.target.value)})} style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc' }} />
              </div>
              <div className="sg-form-group">
                <label className="sg-label" style={{ fontWeight: 'bold', marginBottom: '8px', display: 'block' }}>அதிகபட்ச வயது</label>
                <input className="sg-input" type="number" value={form.ageMax} onChange={e => setForm({...form, ageMax: Number(e.target.value)})} style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc' }} />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div className="sg-form-group">
                <label className="sg-label" style={{ fontWeight: 'bold', marginBottom: '8px', display: 'block' }}>குறைந்த உயரம் (செ.மீ)</label>
                <input className="sg-input" type="number" value={form.heightMinCm} onChange={e => setForm({...form, heightMinCm: Number(e.target.value)})} style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc' }} />
              </div>
              <div className="sg-form-group">
                <label className="sg-label" style={{ fontWeight: 'bold', marginBottom: '8px', display: 'block' }}>அதிகபட்ச உயரம் (செ.மீ)</label>
                <input className="sg-input" type="number" value={form.heightMaxCm} onChange={e => setForm({...form, heightMaxCm: Number(e.target.value)})} style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc' }} />
              </div>
            </div>

            <div className="sg-form-group">
              <label className="sg-label" style={{ fontWeight: 'bold', marginBottom: '8px', display: 'block' }}>விருப்பமான படிப்பு</label>
              <input className="sg-input" placeholder="உ.ம். B.E, MBA" value={form.education} onChange={e => setForm({...form, education: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc' }} />
            </div>

            <div className="sg-form-group">
              <label className="sg-label" style={{ fontWeight: 'bold', marginBottom: '8px', display: 'block' }}>விருப்பமான தொழில்</label>
              <input className="sg-input" placeholder="உ.ம். பொறியாளர், மருத்துவர்" value={form.occupation} onChange={e => setForm({...form, occupation: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc' }} />
            </div>

            <div className="sg-form-group">
              <label className="sg-label" style={{ fontWeight: 'bold', marginBottom: '8px', display: 'block' }}>விருப்பமான இருப்பிடம்</label>
              <input className="sg-input" placeholder="உ.ம். சென்னை" value={form.location} onChange={e => setForm({...form, location: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc' }} />
            </div>

            <button type="submit" disabled={isSaving} style={{ width: '100%', marginTop: '16px', padding: '12px', background: '#7B1E3A', color: '#fff', borderRadius: '6px', fontWeight: 'bold', border: 'none', cursor: 'pointer' }}>
              {isSaving ? 'சேமிக்கப்படுகிறது...' : 'விருப்பங்களைச் சேமி'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
