'use client';
import { useState } from 'react';
import { Card, CardBody, Button, Input } from '@kettimelam/ui';
import { api } from '@/lib/api';

export default function ProfilePage() {
  const [form, setForm] = useState({ fullName: '', heightCm: '', occupation: '' });
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      await api.post('/profiles', {
        fullName: form.fullName,
        gender: 'MALE', // Mock
        dob: '1995-01-01', // Mock
        heightCm: Number(form.heightCm),
        maritalStatus: 'NEVER_MARRIED',
        occupation: form.occupation,
        allowPhotoSharing: true
      });
      setSuccess(true);
    } catch (err: any) {
      alert(err.message);
    }
  }

  if (success) return <h2 style={{ textAlign: 'center', marginTop: '80px' }}>Profile Created Successfully!</h2>;

  return (
    <div style={{ maxWidth: '600px', margin: '40px auto' }}>
      <Card>
        <CardBody>
          <h2>Create Your Profile</h2>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '24px' }}>
            <Input label="Full Name" required value={form.fullName} onChange={e => setForm({...form, fullName: e.target.value})} />
            <Input label="Height (cm)" type="number" required value={form.heightCm} onChange={e => setForm({...form, heightCm: e.target.value})} />
            <Input label="Occupation" value={form.occupation} onChange={e => setForm({...form, occupation: e.target.value})} />
            <Button type="submit">Save Profile</Button>
          </form>
        </CardBody>
      </Card>
    </div>
  );
}
