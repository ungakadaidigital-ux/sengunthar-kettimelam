'use client';

import { useState, useEffect } from 'react';
import { api } from '@/lib/api';

interface Photo {
  id: string;
  url: string;
  privacy: 'PUBLIC' | 'PROTECTED' | 'PRIVATE';
}

export default function PhotosPage() {
  const [file, setFile] = useState<File | null>(null);
  const [privacy, setPrivacy] = useState<'PUBLIC' | 'PROTECTED' | 'PRIVATE'>('PROTECTED');
  const [isUploading, setIsUploading] = useState(false);
  const [message, setMessage] = useState('');
  const [photos, setPhotos] = useState<Photo[]>([]);

  const loadPhotos = async () => {
    try {
      const res = await api.get<Photo[]>('/photos/me');
      setPhotos(res);
    } catch (err) {
      console.error('படங்களை லோடு செய்ய முடியவில்லை');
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
      const formData = new FormData();
      formData.append('file', file);
      
      const uploadRes = await api.post<{ url: string }>('/upload', formData);
      await api.post('/photos', { url: uploadRes.url, privacy });
      
      setMessage('புகைப்படம் வெற்றிகரமாக பதிவேற்றப்பட்டது!');
      setFile(null);
      loadPhotos();
    } catch (err: any) {
      setMessage(err.message || 'படத்தை பதிவேற்ற முடியவில்லை');
    } finally {
      setIsUploading(false);
    }
  }

  // படத்தின் Privacy-ஐ மாற்றும் பங்க்ஷன்
  async function handlePrivacyChange(photoId: string, newPrivacy: string) {
    try {
      await api.patch(`/photos/${photoId}/privacy`, { privacy: newPrivacy });
      // UI-ஐ அப்டேட் செய்
      setPhotos(photos.map(p => p.id === photoId ? { ...p, privacy: newPrivacy as any } : p));
    } catch (err) {
      alert('தனியுரிமையை மாற்ற முடியவில்லை');
    }
  }

  // படத்தை நீக்கும் பங்க்ஷன்
  async function handleDelete(photoId: string) {
    if (!confirm('இந்தப் படத்தை நிச்சயமாக நீக்க வேண்டுமா?')) return;
    try {
      await api.delete(`/photos/${photoId}`);
      setPhotos(photos.filter(p => p.id !== photoId));
    } catch (err) {
      alert('படத்தை நீக்க முடியவில்லை');
    }
  }

  return (
    <div style={{ padding: '24px', maxWidth: '800px', margin: '0 auto' }}>
      <h1 className="page-title" style={{ fontSize: '24px', color: '#7B1E3A', marginBottom: '24px' }}>புகைப்படங்களை நிர்வகிக்க</h1>
      
      {/* Upload Section */}
      <div className="sg-card" style={{ marginBottom: '32px', background: '#fff', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
        <div className="sg-card-body" style={{ padding: '32px' }}>
          <form onSubmit={handleUpload} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            
            <div style={{ border: '2px dashed #C9A227', borderRadius: '12px', padding: '32px', textAlign: 'center', background: '#FAF7F5' }}>
              <input 
                type="file" 
                accept="image/*"
                onChange={e => setFile(e.target.files?.[0] || null)}
                style={{ display: 'none' }}
                id="file-upload"
              />
              <label htmlFor="file-upload" style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '32px' }}>📸</span>
                <span style={{ fontWeight: 'bold', color: '#7B1E3A' }}>{file ? file.name : 'புதிய படத்தைத் தேர்ந்தெடுக்க கிளிக் செய்யவும்'}</span>
                <span style={{ fontSize: '13px', color: '#6B5B52' }}>JPG, PNG, WEBP</span>
              </label>
            </div>
            
            <div className="sg-form-group">
              <label className="sg-label" style={{ fontWeight: 'bold', marginBottom: '8px', display: 'block' }}>தனியுரிமை அமைப்புகள் (Privacy)</label>
              <select 
                className="sg-input" 
                value={privacy} 
                onChange={e => setPrivacy(e.target.value as any)}
                style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc' }}
              >
                <option value="PUBLIC">பொது (அனைவரும் பார்க்கலாம்)</option>
                <option value="PROTECTED">பாதுகாக்கப்பட்டது (விருப்பம் தெரிவித்தவர்கள் மட்டும்)</option>
                <option value="PRIVATE">தனிப்பட்டது (நான் மட்டும்)</option>
              </select>
            </div>

            {message && <p style={{ color: message.includes('வெற்றிகரமாக') ? 'green' : 'red', fontSize: '14px', textAlign: 'center' }}>{message}</p>}
            
            <button type="submit" disabled={!file || isUploading} style={{ width: '100%', padding: '12px', background: '#7B1E3A', color: '#fff', borderRadius: '6px', fontWeight: 'bold', border: 'none', cursor: 'pointer' }}>
              {isUploading ? 'பதிவேற்றப்படுகிறது...' : 'படத்தை பதிவேற்று'}
            </button>
          </form>
        </div>
      </div>

      {/* Gallery Section */}
      <h2 style={{ fontSize: '22px', color: '#7B1E3A', marginBottom: '16px' }}>எனது புகைப்படங்கள்</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '16px' }}>
        {photos.length === 0 ? (
          <p style={{ color: '#6B5B52' }}>இன்னும் எந்தப் படமும் பதிவேற்றப்படவில்லை.</p>
        ) : (
          photos.map(photo => (
            <div key={photo.id} style={{ borderRadius: '12px', overflow: 'hidden', border: '1px solid #E5D9D3', background: '#fff', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
              <img src={photo.url} alt="Profile" style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
              
              <div style={{ padding: '12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {/* படத்தின் Privacy-ஐ இங்கேயே மாற்றலாம் */}
                <select 
                  value={photo.privacy}
                  onChange={(e) => handlePrivacyChange(photo.id, e.target.value)}
                  style={{ width: '100%', padding: '6px', borderRadius: '4px', border: '1px solid #ccc', fontSize: '12px' }}
                >
                  <option value="PUBLIC">பொது</option>
                  <option value="PROTECTED">பாதுகாப்பானது</option>
                  <option value="PRIVATE">தனிப்பட்டது</option>
                </select>

                {/* நீக்கு பட்டன் */}
                <button 
                  onClick={() => handleDelete(photo.id)}
                  style={{ width: '100%', padding: '6px', background: '#ff4d4f', color: 'white', borderRadius: '4px', border: 'none', fontSize: '12px', cursor: 'pointer', fontWeight: 'bold' }}
                >
                  🗑️ நீக்கு
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
