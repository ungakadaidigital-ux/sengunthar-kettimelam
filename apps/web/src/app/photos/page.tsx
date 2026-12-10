'use client';

import { useState } from 'react';
import { api } from '@/lib/api';

export default function PhotosPage() {
  const [file, setFile] = useState<File | null>(null);
  const [privacy, setPrivacy] = useState<'PUBLIC' | 'PROTECTED' | 'PRIVATE'>('PROTECTED');
  const [isUploading, setIsUploading] = useState(false);
  const [message, setMessage] = useState('');

  async function handleUpload(e: React.FormEvent) {
    e.preventDefault();
    if (!file) return;

    setIsUploading(true);
    setMessage('');
    try {
      // 1. Upload file to Cloudinary via our API
      const formData = new FormData();
      formData.append('file', file);

      const uploadRes = await fetch('http://localhost:4000/api/v1/upload', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('accessToken')}`,
        },
        body: formData,
      });
      
      if (!uploadRes.ok) throw new Error('Upload failed');
      const { url } = await uploadRes.json();

      // 2. Save the URL to Database
      await api.post('/photos', { url, privacy });
      
      setMessage('Photo uploaded successfully!');
      setFile(null);
    } catch (err: any) {
      setMessage(err.message || 'Failed to upload photo');
    } finally {
      setIsUploading(false);
    }
  }

  return (
    <div style={{ padding: '24px', maxWidth: '600px', margin: '0 auto' }}>
      <h1 className="page-title">Manage Photos</h1>
      
      <div className="sg-card">
        <div className="sg-card-body" style={{ padding: '32px' }}>
          <form onSubmit={handleUpload} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            
            {/* Modern File Upload Box */}
            <div style={{ border: '2px dashed var(--border)', borderRadius: '12px', padding: '32px', textAlign: 'center', background: '#FAF7F5' }}>
              <input 
                type="file" 
                accept="image/*"
                onChange={e => setFile(e.target.files?.[0] || null)}
                style={{ display: 'none' }}
                id="file-upload"
              />
              <label htmlFor="file-upload" style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '32px' }}>📸</span>
                <span style={{ fontWeight: 'bold', color: 'var(--primary)' }}>{file ? file.name : 'Click to select a photo'}</span>
                <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>JPG, PNG, WEBP up to 5MB</span>
              </label>
            </div>
            
            <div className="sg-form-group">
              <label className="sg-label">Privacy Settings</label>
              <select className="sg-input" value={privacy} onChange={e => setPrivacy(e.target.value as any)}>
                <option value="PUBLIC">Public (Anyone can see)</option>
                <option value="PROTECTED">Protected (Only accepted matches)</option>
                <option value="PRIVATE">Private (Only me)</option>
              </select>
            </div>

            {message && <p style={{ color: message.includes('success') ? 'green' : 'red', fontSize: '14px', textAlign: 'center' }}>{message}</p>}
            
            <button type="submit" className="sg-btn sg-btn--primary" disabled={!file || isUploading} style={{ width: '100%' }}>
              {isUploading ? 'Uploading...' : 'Upload Photo'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
