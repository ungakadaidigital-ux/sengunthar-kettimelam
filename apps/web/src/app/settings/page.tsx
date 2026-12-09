'use client';
import { Card, CardBody, Button } from '@kettimelam/ui';
import { api } from '@/lib/api';
import { useState } from 'react';

export default function SettingsPage() {
  const [isDeleting, setIsDeleting] = useState(false);

  async function handleDelete() {
    if (!confirm('Are you sure? This action cannot be undone.')) return;
    
    setIsDeleting(true);
    try {
      await api.delete('/users/me');
      alert('Account deleted permanently.');
      window.location.href = '/';
    } catch (err: any) {
      alert(err.message);
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto py-8">
      <h1 className="text-2xl font-bold mb-6">Settings</h1>
      
      <Card className="border-2 border-danger">
        <CardBody className="flex flex-col gap-4">
          <h2 className="text-lg font-bold text-danger">Danger Zone</h2>
          <p className="text-sm text-gray-600">
            Deleting your account will permanently remove your profile, photos, and all data according to DPDP Act 2023. This cannot be undone.
          </p>
          <Button variant="danger" onClick={handleDelete} disabled={isDeleting}>
            {isDeleting ? 'Deleting...' : 'Delete My Account'}
          </Button>
        </CardBody>
      </Card>
    </div>
  );
}
