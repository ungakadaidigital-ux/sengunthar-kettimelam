'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';

export default function SettingsPage() {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);
  const [confirmText, setConfirmText] = useState('');

  async function handleDelete() {
    if (confirmText !== 'DELETE') {
      alert('Please type DELETE to confirm.');
      return;
    }
    
    setIsDeleting(true);
    try {
      await api.delete('/users/me');
      alert('Account deleted successfully.');
      window.location.href = '/';
    } catch (err: any) {
      alert(err.message);
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <div style={{ maxWidth: '600px', margin: '40px auto', padding: '0 24px' }}>
      <h1 className="page-title">Account Settings</h1>
      
      <div className="sg-card" style={{ border: '2px solid var(--danger)' }}>
        <div className="sg-card-body">
          <h2 style={{ color: 'var(--danger)', marginTop: 0 }}>Danger Zone</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '14px', lineHeight: '1.6' }}>
            Deleting your account will permanently remove your profile, photos, and all data. This action cannot be undone.
          </p>
          
          <div className="sg-form-group" style={{ marginTop: '24px' }}>
            <label className="sg-label">Type <strong>DELETE</strong> to confirm</label>
            <input 
              className="sg-input" 
              value={confirmText} 
              onChange={e => setConfirmText(e.target.value)} 
              placeholder="DELETE"
            />
          </div>

          <button 
            onClick={handleDelete} 
            disabled={isDeleting || confirmText !== 'DELETE'}
            style={{ 
              background: 'var(--danger)', color: 'white', padding: '12px 24px', 
              border: 'none', borderRadius: '6px', fontWeight: 'bold', 
              cursor: confirmText === 'DELETE' ? 'pointer' : 'not-allowed',
              opacity: confirmText === 'DELETE' ? 1 : 0.5
            }}
          >
            {isDeleting ? 'Deleting...' : 'Delete My Account'}
          </button>
        </div>
      </div>
    </div>
  );
}
