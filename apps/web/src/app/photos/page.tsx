'use client';

import { useState } from 'react';
import { Card, CardBody, Button, Input } from '@kettimelam/ui';
import { api } from '@/lib/api';

export default function PhotosPage() {
  const [url, setUrl] = useState('');
  const [privacy, setPrivacy] = useState<'PUBLIC' | 'PROTECTED' | 'PRIVATE'>('PROTECTED');
  const [isUploading, setIsUploading] = useState(false);
  const [message, setMessage] = useState('');

  async function handleAddPhoto(e: React.FormEvent) {
    e.preventDefault();
    if (!url) return;

    setIsUploading(true);
    setMessage('');
    try {
      await api.post('/photos', { url, privacy });
      setMessage('Photo added successfully!');
      setUrl('');
    } catch (err: any) {
      setMessage(err.message || 'Failed to add photo');
    } finally {
      setIsUploading(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto py-8 px-4">
      <h1 className="text-2xl font-bold mb-6">Manage Photos</h1>
      
      <Card className="mb-6">
        <CardBody>
          <form onSubmit={handleAddPhoto} className="flex flex-col gap-4">
            <Input 
              label="Image URL (Google Drive / Imgur)" 
              placeholder="https://example.com/photo.jpg" 
              value={url} 
              onChange={e => setUrl(e.target.value)} 
              required
            />
            
            <div className="flex flex-col gap-1">
              <label className="text-sm font-semibold">Privacy Settings</label>
              <select 
                className="sg-input" 
                value={privacy} 
                onChange={e => setPrivacy(e.target.value as any)}
              >
                <option value="PUBLIC">Public (Anyone can see)</option>
                <option value="PROTECTED">Protected (Only accepted matches)</option>
                <option value="PRIVATE">Private (Only me)</option>
              </select>
            </div>

            {message && <p className="text-sm text-primary">{message}</p>}
            <Button type="submit" disabled={isUploading}>
              {isUploading ? 'Uploading...' : 'Add Photo'}
            </Button>
          </form>
        </CardBody>
      </Card>
      
      <p className="text-sm text-gray-500 text-center">
        Note: Direct file uploads will be added soon. For now, please paste a public image URL.
      </p>
    </div>
  );
}
