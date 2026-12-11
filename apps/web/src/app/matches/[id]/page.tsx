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
  const [error, setError] = useState('');
  
  // ஜாதகப் பொருத்தம் States
  const [showPorutham, setShowPorutham] = useState(false);
  const [viewerRasi, setViewerRasi] = useState('');
  const [viewerNakshatram, setViewerNakshatram] = useState('');
  const [poruthamResult, setPoruthamResult] = useState<any>(null);

  useEffect(() => {
    if (!id) return;
    api.get(`/profiles/${id}`)
      .then(res => {
        setProfile(res);
        setIsLoading(false);
      })
      .catch(err => {
        setError(err.message || 'Failed to load profile');
        setIsLoading(false);
      });
  }, [id]);

  async function sendInterest() {
    try {
      await api.post('/interests', { receiverId: profile.userId });
      alert('Interest sent successfully!');
    } catch (err: any) {
      alert(err.message);
    }
  }

  async function checkPorutham() {
    if (!viewerRasi || !viewerNakshatram) {
      alert('Please enter your Rasi and Nakshatram');
      return;
    }
    
    try {
      // Backend API Call to calculate Porutham
      const res = await api.post('/horoscope/match', {
        boyRasi: 'Simmam', // தற்காலிகமாக (Viewer-ன் பாலினத்தைப் பொறுத்து மாற வேண்டும்)
        boyNakshatram: viewerNakshatram,
        girlRasi: profile.horoscopeDetails?.rasi || 'Unknown',
        girlNakshatram: profile.horoscopeDetails?.nakshatram || 'Unknown'
      });
      setPoruthamResult(res);
    } catch (err: any) {
      alert(err.message);
    }
  }

  function shareOnWhatsApp() {
    const text = `வணக்கம், Sengunthar Kettimelam-ல் இந்த வரனைப் பாருங்கள்: ${profile.fullName}, ${profile.occupation}. மேலும் விவரங்களுக்கு: ${window.location.href}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  }

  if (isLoading) return <p style={{ textAlign: 'center', marginTop: '50px' }}>Loading profile...</p>;
  if (error) return <p style={{ textAlign: 'center', marginTop: '50px', color: 'red' }}>{error}</p>;
  if (!profile) return null;

  return (
    <div style={{ maxWidth: '900px', margin: '40px auto', padding: '0 24px' }}>
      
      {/* Top Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <Link href="/matches" style={{ color: 'var(--primary)', textDecoration: 'none', fontWeight: 'bold' }}>
          ← Back to Matches
        </Link>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button onClick={shareOnWhatsApp} style={{ background: '#25D366', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>
            Share on WhatsApp
          </button>
          <button onClick={sendInterest} className="sg-btn sg-btn--primary">
            Send Interest
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '32px' }}>
        
        {/* Left Column: Photos */}
        <div>
          <div style={{ width: '100%', height: '300px', background: '#F0EBE8', borderRadius: '12px', overflow: 'hidden', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {profile.photos?.[0] ? (
              <img src={profile.photos[0].url} alt="Main" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              <span>No Photo</span>
            )}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginTop: '8px' }}>
            {profile.photos?.slice(1, 5).map((p: any) => (
              <img key={p.id} src={p.url} alt="Thumb" style={{ width: '100%', height: '80px', objectFit: 'cover', borderRadius: '8px' }} />
            ))}
          </div>
        </div>

        {/* Right Column: Details */}
        <div>
          <h1 style={{ color: 'var(--primary)', margin: '0 0 8px 0', fontSize: '32px' }}>{profile.fullName}</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '16px', marginBottom: '24px' }}>Profile ID: {profile.id.split('-')[0]}</p>

          <div style={{ background: 'white', padding: '24px', borderRadius: '12px', border: '1px solid var(--border)', marginBottom: '24px' }}>
            <h2 style={{ fontSize: '18px', color: 'var(--primary)', marginBottom: '16px' }}>About Me</h2>
            <p style={{ fontSize: '15px', lineHeight: '1.6', color: 'var(--text)' }}>{profile.aboutMe || 'No description provided.'}</p>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '24px' }}>
              <div><strong>Age:</strong> {new Date().getFullYear() - new Date(profile.dob).getFullYear()} yrs</div>
              <div><strong>Height:</strong> {profile.heightCm} cm</div>
              <div><strong>Education:</strong> {profile.highestEducation || 'N/A'}</div>
              <div><strong>Occupation:</strong> {profile.occupation || 'N/A'}</div>
              <div><strong>Location:</strong> {profile.workLocation || 'N/A'}</div>
              <div><strong>Marital Status:</strong> {profile.maritalStatus}</div>
            </div>
          </div>

          <div style={{ background: 'white', padding: '24px', borderRadius: '12px', border: '1px solid var(--border)', marginBottom: '24px' }}>
            <h2 style={{ fontSize: '18px', color: 'var(--primary)', marginBottom: '16px' }}>Family Details</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div><strong>Father:</strong> {profile.familyDetails?.fatherOccupation || 'N/A'}</div>
              <div><strong>Mother:</strong> {profile.familyDetails?.motherOccupation || 'N/A'}</div>
              <div><strong>Siblings:</strong> {profile.familyDetails?.siblingsCount || 'N/A'}</div>
            </div>
          </div>

          <div style={{ background: 'white', padding: '24px', borderRadius: '12px', border: '1px solid var(--border)' }}>
            <h2 style={{ fontSize: '18px', color: 'var(--primary)', marginBottom: '16px' }}>Horoscope Details</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div><strong>Rasi:</strong> {profile.horoscopeDetails?.rasi || 'N/A'}</div>
              <div><strong>Nakshatram:</strong> {profile.horoscopeDetails?.nakshatram || 'N/A'}</div>
            </div>
            
            <button 
              onClick={() => setShowPorutham(!showPorutham)}
              style={{ marginTop: '16px', background: 'transparent', color: 'var(--primary)', border: '1px solid var(--primary)', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer' }}
            >
              {showPorutham ? 'Hide Porutham Calculator' : 'Check Porutham (ஜாதகப் பொருத்தம்)'}
            </button>

            {/* Jathagam Matching Calculator */}
            {showPorutham && (
              <div style={{ marginTop: '16px', background: '#FAF7F5', padding: '16px', borderRadius: '8px', border: '1px dashed var(--border)' }}>
                <h3 style={{ fontSize: '16px', marginBottom: '12px' }}>Calculate Porutham with your details</h3>
                <div style={{ display: 'flex', gap: '12px', marginBottom: '12px' }}>
                  <input type="text" placeholder="Your Rasi" className="sg-input" value={viewerRasi} onChange={e => setViewerRasi(e.target.value)} />
                  <input type="text" placeholder="Your Nakshatram" className="sg-input" value={viewerNakshatram} onChange={e => setViewerNakshatram(e.target.value)} />
                </div>
                <button onClick={checkPorutham} className="sg-btn sg-btn--secondary" style={{ padding: '8px 16px' }}>Calculate</button>
                
                {poruthamResult && (
                  <div style={{ marginTop: '16px', padding: '16px', background: 'white', borderRadius: '8px', textAlign: 'center' }}>
                    <h4 style={{ color: 'var(--primary)', fontSize: '24px', margin: '0 0 8px 0' }}>{poruthamResult.totalScore} / 10</h4>
                    <p style={{ margin: 0, fontWeight: 'bold' }}>{poruthamResult.message}</p>
                  </div>
                )}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
