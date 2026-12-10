'use client';

import { useState, useEffect } from 'react';
import { api } from '@/lib/api';

interface Photo {
  id: string;
  url: string;
  privacy: string;
}

export default function PhotosPage() {
  const [file, setFile] = useState<File | null>(null);
  const [privacy, setPrivacy] = useState<'PUBLIC' | 'PROTECTED' | 'PRIVATE'>('PROTECTED');
  const [isUploading, setIsUploading] = useState(false);
  const [message, setMessage] = useState('');
  const [photos, setPhotos] = useState<Photo[]>([]);

  // பக்கத்தைத் திறக்கும்போது, ஏற்கனவே உள்ள போட்டோக்களை எடுக்கவும்
  const loadPhotos = async () => {
    try {
      // (தற்காலிகமாக Profile ID-ஐ 'me' என்று குறிக்கிறோம். இதை பின்னர் சரிசெய்யலாம்)
      const res = await api.get<Photo[]>('/photos/me');
      setPhotos(res);
    } catch (err) {
      console.error('Failed to load photos');
    }
  };

  useEffect(() => {
    loadPhotos();
  }, []);

  async function handleUpload(e: React.FormEvent) {
    e.preventDefault();
    if (!file) return;

    setIsUploading(true);
    setMessage('');
    try {
      // 1. Upload file to Cloudinary via API Client (api.post)
      const formData = new FormData();
      formData.append('file', file);
      
      const uploadRes = await api.post<{ url: string }>('/upload', formData);

      // 2. Save the URL to Database
      await api.post('/photos', { url: uploadRes.url, privacy });
      
      setMessage('Photo uploaded successfully!');
      setFile(null);
      loadPhotos(); // Refresh Gallery
    } catch (err: any) {
      setMessage(err.message || 'Failed to upload photo');
    } finally {
      setIsUploading(false);
    }
  }

  return (
    <div style={{ padding: '24px', maxWidth: '800px', margin: '0 auto' }}>
      <h1 className="page-title">Manage Photos</h1>
      
      {/* Upload Section */}
      <div className="sg-card" style={{ marginBottom: '32px' }}>
        <div className="sg-card-body" style={{ padding: '32px' }}>
          <form onSubmit={handleUpload} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            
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
                <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>JPG, PNG, WEBP</span>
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

      {/* Gallery Section */}
      <h2 style={{ fontSize: '22px', color: 'var(--primary)', marginBottom: '16px' }}>My Photos</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '16px' }}>
        {photos.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>No photos uploaded yet.</p>
        ) : (
          photos.map(photo => (
            <div key={photo.id} style={{ borderRadius: '12px', overflow: 'hidden', border: '1px solid var(--border)' }}>
              {/* இங்கே தான் URL பயன்படுத்தப்படுகிறது */}
              <img src={photo.url} alt="Profile" style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
              <div style={{ padding: '8px', background: 'white', textAlign: 'center', fontSize: '12px', fontWeight: 'bold' }}>
                {photo.privacy}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
