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
      alert('Preferences saved successfully!');
      router.push('/profile');
    } catch (err: any) {
      alert(err.message);
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div style={{ maxWidth: '600px', margin: '40px auto', padding: '0 24px' }}>
      <h1 className="page-title">Partner Preferences</h1>
      <div className="sg-card">
        <div className="sg-card-body">
          <form onSubmit={handleSave}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
              <div className="sg-form-group">
                <label className="sg-label">Min Age</label>
                <input className="sg-input" type="number" value={form.ageMin} onChange={e => setForm({...form, ageMin: Number(e.target.value)})} />
              </div>
              <div className="sg-form-group">
                <label className="sg-label">Max Age</label>
                <input className="sg-input" type="number" value={form.ageMax} onChange={e => setForm({...form, ageMax: Number(e.target.value)})} />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
              <div className="sg-form-group">
                <label className="sg-label">Min Height (cm)</label>
                <input className="sg-input" type="number" value={form.heightMinCm} onChange={e => setForm({...form, heightMinCm: Number(e.target.value)})} />
              </div>
              <div className="sg-form-group">
                <label className="sg-label">Max Height (cm)</label>
                <input className="sg-input" type="number" value={form.heightMaxCm} onChange={e => setForm({...form, heightMaxCm: Number(e.target.value)})} />
              </div>
            </div>

            <div className="sg-form-group">
              <label className="sg-label">Preferred Education</label>
              <input className="sg-input" placeholder="e.g. B.E, MBA" value={form.education} onChange={e => setForm({...form, education: e.target.value})} />
            </div>

            <div className="sg-form-group">
              <label className="sg-label">Preferred Occupation</label>
              <input className="sg-input" placeholder="e.g. Engineer, Doctor" value={form.occupation} onChange={e => setForm({...form, occupation: e.target.value})} />
            </div>

            <div className="sg-form-group">
              <label className="sg-label">Preferred Location</label>
              <input className="sg-input" placeholder="e.g. Chennai" value={form.location} onChange={e => setForm({...form, location: e.target.value})} />
            </div>

            <button type="submit" className="sg-btn sg-btn--primary" disabled={isSaving} style={{ width: '100%', marginTop: '16px' }}>
              {isSaving ? 'Saving...' : 'Save Preferences'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
