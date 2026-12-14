'use client';

import { useState, useEffect } from 'react';
import { api } from '@/lib/api';
import Link from 'next/link';

export default function VerificationPage() {
  const [status, setStatus] = useState<string>('NONE');
  const [idType, setIdType] = useState('AADHAAR');
  const [idNumber, setIdNumber] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    api.get<any>('/verifications/me').then(res => {
      if (res) setStatus(res.status);
    }).catch(() => {});
  }, []);

  async function handleUpload(e: React.FormEvent) {
    e.preventDefault();
    if (!file || !idNumber) return;

    setIsUploading(true);
    setMessage('');
    try {
      // 1. Upload document image
      const formData = new FormData();
      formData.append('file', file);
      const uploadRes = await api.post<{ url: string }>('/upload', formData);

      // 2. Submit for verification
      await api.post('/verifications', {
        idType,
        idNumber,
        documentUrl: uploadRes.url,
      });
      setStatus('PENDING');
      setMessage('சரிபார்ப்பு வெற்றிகரமாகச் சமர்ப்பிக்கப்பட்டது! நிர்வாகி ஒப்புதலுக்காகக் காத்திருக்கவும்.');
    } catch (err: any) {
      setMessage(err.message || 'சரிபார்ப்பைச் சமர்ப்பிக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்.');
    } finally {
      setIsUploading(false);
    }
  }

  // சரிபார்க்கப்பட்ட நிலை (Success State)
  if (status === 'VERIFIED') {
    return (
      <div style={{ maxWidth: '600px', margin: '80px auto', textAlign: 'center', padding: '0 24px' }}>
        <div style={{ background: '#fff', padding: '40px', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
          <h1 style={{ color: '#16A34A', fontSize: '28px', fontWeight: 'bold', marginBottom: '16px' }}>
            ✅ சரிபார்க்கப்பட்ட சுயவிவரம்
          </h1>
          <p style={{ color: '#6B5B52', fontSize: '16px', marginBottom: '24px' }}>
            உங்கள் சுயவிவரம் சரிபார்க்கப்பட்டது. இப்போது உங்களுக்கு 'சரிபார்க்கப்பட்டது' (Verified) பேட்ஜ் உள்ளது.
          </p>
          <Link 
            href="/profile" 
            style={{ background: '#7B1E3A', color: '#fff', padding: '12px 24px', borderRadius: '6px', fontWeight: 'bold', textDecoration: 'none', display: 'inline-block' }}
          >
            சுயவிவரத்திற்குத் திரும்பு
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '600px', margin: '40px auto', padding: '0 24px' }}>
      <h1 className="page-title" style={{ fontSize: '28px', color: '#7B1E3A', marginBottom: '24px', fontWeight: 'bold' }}>
        அரசு அடையாள சரிபார்ப்பு
      </h1>
      
      {/* நிலுவையில் உள்ள நிலை (Pending State) */}
      {status === 'PENDING' ? (
        <div className="sg-card" style={{ padding: '40px', textAlign: 'center', border: '2px solid #C9A227', background: '#fff', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
          <h2 style={{ color: '#7B1E3A', fontSize: '22px', fontWeight: 'bold', marginBottom: '12px' }}>
            சரிபார்ப்பு நிலுவையில் உள்ளது
          </h2>
          <p style={{ color: '#6B5B52', fontSize: '16px', lineHeight: '1.6' }}>
            உங்கள் ஆவணம் தற்போது நிர்வாகக் குழுவால் பரிசீலிக்கப்படுகிறது. இதற்கு பொதுவாக 24-48 மணி நேரம் ஆகும்.
          </p>
        </div>
      ) : (
        /* படிவம் (Form State) */
        <div className="sg-card" style={{ background: '#fff', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
          <div className="sg-card-body" style={{ padding: '32px' }}>
            <p style={{ marginBottom: '24px', color: '#6B5B52', fontSize: '15px', lineHeight: '1.6' }}>
              சரிபார்க்கப்பட்ட (Verified) பேட்ஜைப் பெற உங்கள் அரசு அடையாள அட்டையை (ஆதார்/பான்) பதிவேற்றவும். இது மற்றவர்களின் நம்பிக்கையை அதிகரிக்கும் மற்றும் அதிக வரன்களைப் பெற உதவும்.
            </p>
            
            <form onSubmit={handleUpload} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              
              <div className="sg-form-group">
                <label className="sg-label" style={{ fontWeight: 'bold', marginBottom: '8px', display: 'block' }}>அடையாள அட்டை வகை</label>
                <select 
                  className="sg-input" 
                  value={idType} 
                  onChange={e => setIdType(e.target.value)}
                  style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc' }}
                >
                  <option value="AADHAAR">ஆதார் அட்டை (Aadhaar)</option>
                  <option value="PAN">பான் அட்டை (PAN)</option>
                  <option value="PASSPORT">கடவுச்சீட்டு (Passport)</option>
                </select>
              </div>

              <div className="sg-form-group">
                <label className="sg-label" style={{ fontWeight: 'bold', marginBottom: '8px', display: 'block' }}>அடையாள அட்டை எண்</label>
                <input 
                  className="sg-input" 
                  required 
                  value={idNumber} 
                  onChange={e => setIdNumber(e.target.value)} 
                  placeholder="அடையாள அட்டை எண்ணை உள்ளிடவும்" 
                  style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc' }}
                />
              </div>

              <div className="sg-form-group">
                <label className="sg-label" style={{ fontWeight: 'bold', marginBottom: '8px', display: 'block' }}>ஆவணத்தைப் பதிவேற்று (படம்/PDF)</label>
                <input 
                  type="file" 
                  accept="image/*,.pdf" 
                  onChange={e => setFile(e.target.files?.[0] || null)} 
                  style={{ marginTop: '8px', display: 'block', width: '100%' }} 
                />
              </div>

              {message && <p style={{ color: message.includes('வெற்றிகரமாக') ? 'green' : 'red', fontSize: '14px', fontWeight: 'bold' }}>{message}</p>}

              <button 
                type="submit" 
                disabled={isUploading || !file} 
                style={{ width: '100%', marginTop: '16px', padding: '12px', background: file ? '#7B1E3A' : '#ccc', color: '#fff', borderRadius: '6px', fontWeight: 'bold', border: 'none', cursor: file ? 'pointer' : 'not-allowed' }}
              >
                {isUploading ? 'பதிவேற்றப்படுகிறது...' : 'சரிபார்ப்பிற்குச் சமர்ப்பி'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
