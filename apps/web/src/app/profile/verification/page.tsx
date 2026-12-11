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
      setMessage('Verification submitted successfully! Please wait for Admin approval.');
    } catch (err: any) {
      setMessage(err.message || 'Failed to submit verification');
    } finally {
      setIsUploading(false);
    }
  }

  if (status === 'VERIFIED') {
    return (
      <div style={{ maxWidth: '600px', margin: '80px auto', textAlign: 'center' }}>
        <h1 style={{ color: 'green', fontSize: '32px' }}>✅ Verified Profile</h1>
        <p>Your profile is verified. You now have a Verified Badge.</p>
        <Link href="/profile" className="sg-btn sg-btn--primary" style={{ marginTop: '24px', display: 'inline-block' }}>Back to Profile</Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '600px', margin: '40px auto', padding: '0 24px' }}>
      <h1 className="page-title">ID Verification</h1>
      
      {status === 'PENDING' ? (
        <div className="sg-card" style={{ padding: '40px', textAlign: 'center', border: '2px solid var(--secondary)' }}>
          <h2 style={{ color: 'var(--primary)' }}>Verification Pending</h2>
          <p>Your document is currently under review by our admin team. This usually takes 24-48 hours.</p>
        </div>
      ) : (
        <div className="sg-card">
          <div className="sg-card-body">
            <p style={{ marginBottom: '24px', color: 'var(--text-muted)' }}>
              Upload your Government ID (Aadhaar/PAN) to get a Verified Badge. This builds trust and helps you get more matches.
            </p>
            
            <form onSubmit={handleUpload}>
              <div className="sg-form-group">
                <label className="sg-label">ID Type</label>
                <select className="sg-input" value={idType} onChange={e => setIdType(e.target.value)}>
                  <option value="AADHAAR">Aadhaar Card</option>
                  <option value="PAN">PAN Card</option>
                  <option value="PASSPORT">Passport</option>
                </select>
              </div>

              <div className="sg-form-group">
                <label className="sg-label">ID Number</label>
                <input className="sg-input" required value={idNumber} onChange={e => setIdNumber(e.target.value)} placeholder="Enter ID Number" />
              </div>

              <div className="sg-form-group">
                <label className="sg-label">Upload Document (Image/PDF)</label>
                <input type="file" accept="image/*,.pdf" onChange={e => setFile(e.target.files?.[0] || null)} style={{ marginTop: '8px' }} />
              </div>

              {message && <p style={{ color: 'var(--primary)', fontSize: '14px', marginBottom: '16px' }}>{message}</p>}

              <button type="submit" className="sg-btn sg-btn--primary" disabled={isUploading || !file} style={{ width: '100%' }}>
                {isUploading ? 'Uploading...' : 'Submit for Verification'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
