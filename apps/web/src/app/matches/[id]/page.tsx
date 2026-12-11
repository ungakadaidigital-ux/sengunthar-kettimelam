'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import Link from 'next/link';

export default function ProfileDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const [profile, setProfile] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    api.get(`/profiles/${id}`)
      .then(res => { setProfile(res); setIsLoading(false); })
      .catch(() => setIsLoading(false));
  }, [id]);

  async function sendInterest() {
    try {
      await api.post('/interests', { receiverId: profile.userId });
      alert('Interest sent successfully!');
    } catch (err: any) { alert(err.message); }
  }

  function shareOnWhatsApp() {
    const text = `வணக்கம், Sengunthar Kettimelam-ல் இந்த வரனைப் பாருங்கள்: ${profile.fullName}, ${profile.occupation}. மேலும் விவரங்களுக்கு: ${window.location.href}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  }

  if (isLoading) return <p style={{ textAlign: 'center', marginTop: '50px' }}>Loading...</p>;
  if (!profile) return <p style={{ textAlign: 'center', marginTop: '50px' }}>Profile not found.</p>;

  return (
    <div style={{ maxWidth: '900px', margin: '40px auto', padding: '0 24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <Link href="/matches" style={{ color: 'var(--primary)', fontWeight: 'bold' }}>← Back</Link>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button onClick={shareOnWhatsApp} style={{ background: '#25D366', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>Share WhatsApp</button>
          <button onClick={sendInterest} className="sg-btn sg-btn--primary">Send Interest</button>
        </div>
      </div>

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

          {/* Contact Details Box */}
          <div className="sg-card" style={{ padding: '24px' }}>
            <h2 style={{ fontSize: '18px', color: 'var(--primary)', marginBottom: '16px' }}>Contact Details</h2>
            
            {profile.user?.phone ? (
              <div style={{ background: '#F0FDF4', padding: '16px', borderRadius: '8px', border: '1px solid #22C55E' }}>
                <p style={{ margin: '0 0 8px 0' }}><strong>Phone:</strong> {profile.user.phone}</p>
                <p style={{ margin: 0 }}><strong>Email:</strong> {profile.user.email}</p>
              </div>
            ) : (
              <div style={{ background: '#FEF2F2', padding: '16px', borderRadius: '8px', border: '1px solid #EF4444', textAlign: 'center' }}>
                <p style={{ margin: '0 0 16px 0', fontSize: '14px', color: '#B91C1C' }}>
                  இந்த வரனின் தொடர்பு விவரங்களைப் பார்க்க Premium உறுப்பினராக மாறவும்.
                </p>
                <Link href="/billing" className="sg-btn sg-btn--secondary" style={{ display: 'inline-block', padding: '8px 24px' }}>
                  Upgrade to Premium
                </Link>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
