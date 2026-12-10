'use client';
import { useState } from 'react';
import { api } from '@/lib/api';

export default function ProfilePage() {
  const [form, setForm] = useState({ fullName: '', heightCm: '', occupation: '', location: '' });
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      await api.post('/profiles', {
        fullName: form.fullName,
        gender: 'MALE', // Mock for now
        dob: '1995-01-01', // Mock for now
        heightCm: Number(form.heightCm),
        maritalStatus: 'NEVER_MARRIED',
        occupation: form.occupation,
        allowPhotoSharing: true
      });
      setSuccess(true);
    } catch (err: any) {
      alert(err.message);
    }
  }

  if (success) return <h2 style={{ textAlign: 'center', marginTop: '80px', color: 'var(--primary)' }}>Profile Created Successfully!</h2>;

  return (
    <div style={{ maxWidth: '600px', margin: '40px auto', padding: '0 24px' }}>
      <h1 className="page-title">Create Your Profile</h1>
      <div className="sg-card">
        <div className="sg-card-body">
          <form onSubmit={handleSubmit}>
            <div className="sg-form-group">
              <label className="sg-label">Full Name</label>
              <input className="sg-input" required value={form.fullName} onChange={e => setForm({...form, fullName: e.target.value})} />
            </div>
            
            <div className="sg-form-group">
              <label className="sg-label">Height (cm)</label>
              <input type="number" className="sg-input" required value={form.heightCm} onChange={e => setForm({...form, heightCm: e.target.value})} />
            </div>

            <div className="sg-form-group">
              <label className="sg-label">Occupation</label>
              <input className="sg-input" value={form.occupation} onChange={e => setForm({...form, occupation: e.target.value})} />
            </div>

            <div className="sg-form-group">
              <label className="sg-label">Work Location</label>
              <input className="sg-input" value={form.location} onChange={e => setForm({...form, location: e.target.value})} />
            </div>

            <button type="submit" className="sg-btn sg-btn--primary" style={{ width: '100%', marginTop: '16px' }}>
              Save Profile
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
