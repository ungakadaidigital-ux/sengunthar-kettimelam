'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import Link from 'next/link';

export default function ProfileClient({ id }: { id: string }) {
  const router = useRouter();
  const [profile, setProfile] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaved, setIsSaved] = useState(false);

  const [showReport, setShowReport] = useState(false);
  const [reportReason, setReportReason] = useState('FAKE_PROFILE');
  const [reportDesc, setReportDesc] = useState('');

  useEffect(() => {
    if (!id) return;
    
    // Record the view
    api.post(`/activity/view/${id}`).catch(() => {});

    api.get(`/profiles/${id}`)
      .then(res => { 
        setProfile(res); 
        setIsLoading(false); 
        // Check if already saved
        return api.get<any[]>('/activity/saved');
      })
      .then(saved => {
        if (saved && saved.some(s => s.profileId === id)) setIsSaved(true);
      })
      .catch(() => setIsLoading(false));
  }, [id]);

  async function toggleSave() {
    try {
      if (isSaved) {
        await api.delete(`/activity/save/${id}`);
        setIsSaved(false);
      } else {
        await api.post(`/activity/save/${id}`);
        setIsSaved(true);
      }
    } catch (err: any) {
      alert(err.message);
    }
  }

  async function sendInterest() {
    try {
      await api.post('/interests', { receiverId: profile.userId });
      alert('Interest sent successfully!');
    } catch (err: any) { alert(err.message); }
  }

  async function handleReport() {
    try {
      await api.post('/reports', { reportedUserId: profile.userId, reason: reportReason, description: reportDesc });
      alert('Report submitted.');
      setShowReport(false);
    } catch (err: any) { alert(err.message); }
  }

  if (isLoading) return <p style={{ textAlign: 'center', marginTop: '50px' }}>Loading...</p>;
  if (!profile) return <p style={{ textAlign: 'center', marginTop: '50px' }}>Profile not found.</p>;

  return (
    <div style={{ maxWidth: '900px', margin: '40px auto', padding: '0 24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <Link href="/matches" style={{ color: 'var(--primary)', fontWeight: 'bold' }}>← Back</Link>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button onClick={toggleSave} style={{ background: isSaved ? 'var(--primary)' : 'transparent', color: isSaved ? 'white' : 'var(--primary)', border: '1px solid var(--primary)', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>
            {isSaved ? '★ Saved' : '☆ Save'}
          </button>
          <button onClick={() => setShowReport(true)} style={{ background: 'transparent', color: 'var(--danger)', border: '1px solid var(--danger)', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer' }}>
            🚩 Report
          </button>
          <button onClick={sendInterest} className="sg-btn sg-btn--primary">Send Interest</button>
        </div>
      </div>

      {showReport && (
        <div style={{ background: '#FEF2F2', padding: '24px', borderRadius: '12px', border: '1px solid #FCA5A5', marginBottom: '24px' }}>
          <h3 style={{ marginTop: 0, color: '#B91C1C' }}>Report this Profile</h3>
          <div className="sg-form-group">
            <label className="sg-label">Reason</label>
            <select className="sg-input" value={reportReason} onChange={e => setReportReason(e.target.value)}>
              <option value="FAKE_PROFILE">Fake Profile</option>
              <option value="HARASSMENT">Harassment</option>
              <option value="SCAM">Scam</option>
              <option value="OTHER">Other</option>
            </select>
          </div>
          <div className="sg-form-group">
            <label className="sg-label">Description (Optional)</label>
            <input className="sg-input" value={reportDesc} onChange={e => setReportDesc(e.target.value)} />
          </div>
          <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
            <button onClick={handleReport} style={{ background: 'var(--danger)', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '6px', cursor: 'pointer' }}>Submit</button>
            <button onClick={() => setShowReport(false)} style={{ background: 'transparent', border: '1px solid #ccc', padding: '10px 20px', borderRadius: '6px', cursor: 'pointer' }}>Cancel</button>
          </div>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '32px' }}>
        <div>
          <div style={{ height: '300px', background: '#F0EBE8', borderRadius: '12px', overflow: 'hidden' }}>
            {profile.photos?.[0] ? <img src={profile.photos[0].url} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : 'No Photo'}
          </div>
        </div>
        <div>
          <h1 style={{ color: 'var(--primary)', fontSize: '32px', margin: '0 0 24px 0' }}>{profile.fullName}</h1>
          <div className="sg-card" style={{ padding: '24px', marginBottom: '24px' }}>
            <h2 style={{ fontSize: '18px', color: 'var(--primary)' }}>About</h2>
            <p>{profile.aboutMe || 'No description'}</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '16px' }}>
              <div><strong>Age:</strong> {new Date().getFullYear() - new Date(profile.dob).getFullYear()}</div>
              <div><strong>Height:</strong> {profile.heightCm} cm</div>
              <div><strong>Occupation:</strong> {profile.occupation || 'N/A'}</div>
              <div><strong>Location:</strong> {profile.workLocation || 'N/A'}</div>
            </div>
          </div>
          <div className="sg-card" style={{ padding: '24px' }}>
            <h2 style={{ fontSize: '18px', color: 'var(--primary)', marginBottom: '16px' }}>Contact Details</h2>
            {profile.user?.phone ? (
              <div style={{ background: '#F0FDF4', padding: '16px', borderRadius: '8px', border: '1px solid #22C55E' }}>
                <p style={{ margin: '0 0 8px 0' }}><strong>Phone:</strong> {profile.user.phone}</p>
                <p style={{ margin: 0 }}><strong>Email:</strong> {profile.user.email}</p>
              </div>
            ) : (
              <div style={{ background: '#FEF2F2', padding: '16px', borderRadius: '8px', border: '1px solid #EF4444', textAlign: 'center' }}>
                <p style={{ margin: '0 0 16px 0', fontSize: '14px', color: '#B91C1C' }}>இந்த வரனின் தொடர்பு விவரங்களைப் பார்க்க Premium உறுப்பினராக மாறவும்.</p>
                <Link href="/billing" className="sg-btn sg-btn--secondary" style={{ display: 'inline-block', padding: '8px 24px' }}>Upgrade to Premium</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
